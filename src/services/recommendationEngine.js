import { MOCK_PRODUCTS } from '../data/mockProducts';

/**
 * Shopping Personality Analyzer Engine
 */
export function analyzeShoppingPersonality(userQuery = '', currentPersona = 'all') {
  const q = userQuery.toLowerCase();
  
  let primaryType = 'Budget Saver';
  let confidence = 88;
  let secondaryType = 'Tech Enthusiast';
  let style = 'Focuses on getting maximum performance per currency spent while avoiding unnecessary premium markups.';
  let pitfalls = 'May risk sacrificing long-term build durability or warranty coverage for initial cheap savings.';
  let approach = 'I will highlight high-value options, price drop alerts, and total cost of ownership analysis.';

  if (currentPersona === 'student' || q.includes('student') || q.includes('college') || q.includes('study')) {
    primaryType = 'Student';
    confidence = 94;
    secondaryType = 'Budget Saver';
    style = 'Needs durable, portable equipment that lasts 4+ academic years on a student budget.';
    pitfalls = 'Overpaying for base storage or buying underpowered machines that slow down by year 3.';
    approach = 'I will focus on battery endurance, student discounts, and multi-year academic reliability.';
  } else if (currentPersona === 'gamer' || q.includes('game') || q.includes('fps') || q.includes('gaming') || q.includes('gpu')) {
    primaryType = 'Gamer';
    confidence = 96;
    secondaryType = 'Tech Enthusiast';
    style = 'Demands high FPS performance, low latency input, and optimal thermal cooling under load.';
    pitfalls = 'Overspending on RGB lighting aesthetic while bottlenecking GPU/CPU processing.';
    approach = 'I will provide FPS benchmarks, thermal ratings, and display refresh rate matrixes.';
  } else if (currentPersona === 'developer' || q.includes('code') || q.includes('programming') || q.includes('developer') || q.includes('ai') || q.includes('docker')) {
    primaryType = 'Developer / AI Engineer';
    confidence = 95;
    secondaryType = 'Tech Enthusiast';
    style = 'Prioritizes high RAM capacity, rapid CPU compile speeds, and multi-monitor productivity.';
    pitfalls = 'Underestimating RAM requirements for Docker/VM containers and local LLM execution.';
    approach = 'I will evaluate IDE startup times, build benchmarks, and container memory headroom.';
  } else if (currentPersona === 'creative' || q.includes('video') || q.includes('editing') || q.includes('adobe') || q.includes('render') || q.includes('photo')) {
    primaryType = 'Creative Professional';
    confidence = 92;
    secondaryType = 'Premium Buyer';
    style = 'Requires color accurate displays (Delta E < 1.0), high GPU acceleration, and fast storage bandwidth.';
    pitfalls = 'Choosing low color coverage screens that distort client color output.';
    approach = 'I will analyze 4K/8K render times, color gamut Delta E accuracy, and external SSD transfer speeds.';
  } else if (currentPersona === 'business' || q.includes('business') || q.includes('office') || q.includes('enterprise') || q.includes('work')) {
    primaryType = 'Business User';
    confidence = 90;
    secondaryType = 'Minimalist';
    style = 'Needs rock-solid reliability, enterprise security features, and maximum tax/ROI depreciation benefit.';
    pitfalls = 'Ignoring onsite warranty repair response times and IT management compatibility.';
    approach = 'I will present ROI calculators, tax expense deductions, and onsite service guarantees.';
  } else if (currentPersona === 'sustainability' || q.includes('eco') || q.includes('recycled') || q.includes('green')) {
    primaryType = 'Sustainability Focused';
    confidence = 93;
    secondaryType = 'Minimalist';
    style = 'Prioritizes eco-friendly materials, repairability index, carbon neutrality, and long product lifespans.';
    pitfalls = 'Falling for greenwashing marketing without checking official repairability and recycling metrics.';
    approach = 'I will analyze eco-scores, carbon footprint reductions, and DIY repairability ratings.';
  }

  return {
    primaryType,
    confidence,
    secondaryType,
    style,
    pitfalls,
    approach
  };
}

/**
 * Filter recommendations based on category, budget, mode, and currency
 */
export function getRecommendations({ category = 'all', mode = 'standard', currency = 'inr', maxBudget = null, searchKeywords = '' }) {
  let filtered = [...MOCK_PRODUCTS];

  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (searchKeywords && searchKeywords.trim()) {
    const query = searchKeywords.toLowerCase();
    const matches = filtered.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.bestFor.toLowerCase().includes(query) ||
      p.keyFeatures.some(f => f.toLowerCase().includes(query))
    );
    if (matches.length > 0) {
      filtered = matches;
    }
  }

  let exactMatches = [...filtered];
  let budgetTooLow = false;
  let minimumPriceInCategory = 0;
  let budgetAlternatives = [];

  const categoryPool = category && category !== 'all' 
    ? MOCK_PRODUCTS.filter(p => p.category === category)
    : MOCK_PRODUCTS;

  minimumPriceInCategory = categoryPool.length > 0 
    ? Math.min(...categoryPool.map(p => currency === 'inr' ? p.inrPrice : p.usdPrice))
    : (currency === 'inr' ? 14999 : 149);

  if (maxBudget !== null && maxBudget > 0) {
    const underBudget = filtered.filter(p => (currency === 'inr' ? p.inrPrice : p.usdPrice) <= maxBudget);
    if (underBudget.length > 0) {
      exactMatches = underBudget;
    } else {
      budgetTooLow = true;
      budgetAlternatives = [...categoryPool].sort((a, b) => (currency === 'inr' ? a.inrPrice - b.inrPrice : a.usdPrice - b.usdPrice)).slice(0, 2);
    }
  }

  exactMatches.sort((a, b) => b.overallScore - a.overallScore);

  const overallBest = exactMatches.find(p => p.isOverallBest) || exactMatches[0] || null;
  const bestValue = exactMatches.find(p => p.isBestValue) || exactMatches[1] || exactMatches[0] || null;

  return {
    products: exactMatches,
    overallBest,
    bestValue,
    budgetTooLow,
    minimumPriceInCategory,
    budgetAlternatives,
    count: exactMatches.length
  };
}

/**
 * Generate complete Master Prompt Master Response
 */
export function generateStructuredAssistantReply(userMessage, currentCategory = 'all', mode = 'standard', currency = 'inr', maxBudget = null) {
  const text = userMessage.toLowerCase();

  let detectedBudget = maxBudget;
  const budgetMatch = text.match(/\$?₹?(\d{3,6})/);
  if (budgetMatch && (!detectedBudget || detectedBudget === 0)) {
    detectedBudget = parseInt(budgetMatch[1], 10);
  }

  let detectedCategory = currentCategory;
  if (text.includes('laptop') || text.includes('macbook') || text.includes('computer') || text.includes('pc')) detectedCategory = 'laptops';
  else if (text.includes('phone') || text.includes('mobile') || text.includes('iphone') || text.includes('pixel') || text.includes('galaxy') || text.includes('smartphone')) detectedCategory = 'smartphones';
  else if (text.includes('headphone') || text.includes('earbud') || text.includes('audio') || text.includes('sony') || text.includes('anc')) detectedCategory = 'headphones';
  else if (text.includes('watch') || text.includes('smartwatch') || text.includes('fitness')) detectedCategory = 'smartwatches';
  else if (text.includes('game') || text.includes('ps5') || text.includes('playstation') || text.includes('console')) detectedCategory = 'gaming';

  const personality = analyzeShoppingPersonality(userMessage, mode);
  const results = getRecommendations({
    category: detectedCategory,
    mode,
    currency,
    maxBudget: detectedBudget,
    searchKeywords: text
  });

  const currSymbol = currency === 'inr' ? '₹' : '$';

  if (results.budgetTooLow) {
    return {
      type: 'budget_warning',
      personality,
      detectedBudget: detectedBudget || (currency === 'inr' ? 30000 : 300),
      minimumPriceInCategory: results.minimumPriceInCategory,
      suggestedAlternatives: results.budgetAlternatives,
      message: `Your specified budget limit of ${currSymbol}${detectedBudget} is below the minimum starting price (${currSymbol}${results.minimumPriceInCategory}) for high-grade products in this category. Here are the closest high-value recommendations and refurbished options!`
    };
  }

  const primaryProduct = results.overallBest || results.products[0];
  const secondaryProduct = results.bestValue && results.bestValue.id !== primaryProduct.id ? results.bestValue : (results.products[1] || null);

  return {
    type: 'recommendation',
    category: detectedCategory,
    mode,
    currency,
    personality,
    
    // Core Master Prompt Response Sections
    primaryProduct,
    secondaryProduct,
    allMatches: results.products,

    modeAnalysis: mode === 'gamer' ? {
      gameFps: primaryProduct.benchmarks?.gamerFps || { valorant: 144, gtaV: 75, cyberpunk: 45 },
      roadmap: 'Next 6 Months: Stock setup • Next 2 Years: Storage expansion • Next 5 Years: Full GPU cycle'
    } : mode === 'developer' ? {
      ideStartupSec: primaryProduct.benchmarks?.ideStartupSec || 1.2,
      fullBuildMin: primaryProduct.benchmarks?.fullBuildMin || 2.8,
      dockerTabs: primaryProduct.benchmarks?.dockerTabsPerf || '100+ Tabs + 3 Docker Containers'
    } : mode === 'creator' ? {
      render4kTime: primaryProduct.benchmarks?.render4kTime || '4m 12s',
      deltaE: primaryProduct.benchmarks?.deltaE || '0.8 (Color Calibrated Display)'
    } : mode === 'sustainability' ? {
      ecoScore: primaryProduct.ecoScore || 9.0,
      carbonReduction: '-35% CO2 reduction vs traditional build'
    } : null,
    
    buyingTips: [
      "Check manufacturer certified refurbished outlets for 15-20% savings with full 1-year warranty.",
      "Verify display anti-glare specs and return policy windows (aim for 14-30 day hassle-free window).",
      "Avoid overpaying for base storage upgrades when cloud or external SSD storage is significantly cheaper."
    ],
    
    accessories: primaryProduct ? primaryProduct.accessories : [],
    
    finalRecommendation: primaryProduct 
      ? `If I had your exact requirements, I would choose **${primaryProduct.name}** because it achieves an **${primaryProduct.overallScore}/100 Overall Score**, has an expected lifespan of **${primaryProduct.expectedLifespan}**, and provides unmatched build quality (${primaryProduct.buildQuality}).`
      : 'Select a product category to get your tailored recommendation.',
    
    alternativeOptions: secondaryProduct 
      ? `If you want to save extra cash while maintaining peak features, **${secondaryProduct.name}** (Refurbished/Value pick at ${currSymbol}${currency === 'inr' ? secondaryProduct.inrPrice : secondaryProduct.usdPrice}) is your best alternative.`
      : 'Check refurbished listings for previous generation flagships.'
  };
}
