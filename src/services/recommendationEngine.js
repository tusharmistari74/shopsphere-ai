import { MOCK_PRODUCTS } from '../data/mockProducts';

/**
 * Recommendation Engine for ShopSphere AI
 */
export function getRecommendations({ category = 'all', persona = 'all', maxBudget = null, searchKeywords = '' }) {
  let filtered = [...MOCK_PRODUCTS];

  // 1. Category Filter
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  // 2. Persona Filter
  if (persona && persona !== 'all') {
    const personaMatches = filtered.filter(p => p.personas && p.personas.includes(persona));
    if (personaMatches.length > 0) {
      filtered = personaMatches;
    }
  }

  // 3. Keyword Filter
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

  // 4. Budget check & fallback alternatives
  let exactMatches = [...filtered];
  let budgetTooLow = false;
  let minimumPriceInCategory = 0;
  let budgetAlternatives = [];

  const categoryPool = category && category !== 'all' 
    ? MOCK_PRODUCTS.filter(p => p.category === category)
    : MOCK_PRODUCTS;

  minimumPriceInCategory = categoryPool.length > 0 
    ? Math.min(...categoryPool.map(p => p.price))
    : 149;

  if (maxBudget !== null && maxBudget > 0) {
    const underBudget = filtered.filter(p => p.price <= maxBudget);
    if (underBudget.length > 0) {
      exactMatches = underBudget;
    } else {
      budgetTooLow = true;
      budgetAlternatives = [...categoryPool].sort((a, b) => a.price - b.price).slice(0, 2);
    }
  }

  // Sort exact matches by overall score (out of 100)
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
 * Generate ShopSphere AI structured reply adhering strictly to the 11-section output format
 */
export function generateStructuredAssistantReply(userMessage, currentCategory = 'all', currentPersona = 'all', maxBudget = null) {
  const text = userMessage.toLowerCase();

  // Extract budget
  let detectedBudget = maxBudget;
  const budgetMatch = text.match(/\$?(\d{3,4})/);
  if (budgetMatch && (!detectedBudget || detectedBudget === 0)) {
    detectedBudget = parseInt(budgetMatch[1], 10);
  }

  // Detect category
  let detectedCategory = currentCategory;
  if (text.includes('laptop') || text.includes('macbook') || text.includes('computer') || text.includes('pc')) detectedCategory = 'laptops';
  else if (text.includes('phone') || text.includes('mobile') || text.includes('iphone') || text.includes('pixel') || text.includes('galaxy') || text.includes('smartphone')) detectedCategory = 'smartphones';
  else if (text.includes('headphone') || text.includes('earbud') || text.includes('audio') || text.includes('sony') || text.includes('anc')) detectedCategory = 'headphones';
  else if (text.includes('watch') || text.includes('smartwatch') || text.includes('fitness')) detectedCategory = 'smartwatches';
  else if (text.includes('game') || text.includes('ps5') || text.includes('playstation') || text.includes('console')) detectedCategory = 'gaming';

  const results = getRecommendations({
    category: detectedCategory,
    persona: currentPersona,
    maxBudget: detectedBudget,
    searchKeywords: text
  });

  if (results.budgetTooLow) {
    return {
      type: 'budget_warning',
      detectedBudget: detectedBudget || 300,
      minimumPriceInCategory: results.minimumPriceInCategory,
      suggestedAlternatives: results.budgetAlternatives,
      message: `Your budget limit of $${detectedBudget} is below the minimum entry price ($${results.minimumPriceInCategory}) for high-grade products in this class. Here are the closest high-value recommendations and refurbished options!`
    };
  }

  const primaryProduct = results.overallBest || results.products[0];
  const secondaryProduct = results.bestValue && results.bestValue.id !== primaryProduct.id ? results.bestValue : (results.products[1] || null);

  return {
    type: 'recommendation',
    category: detectedCategory,
    persona: currentPersona,
    
    // 11 Format Sections
    understandingNeeds: `Identified primary request for **${detectedCategory.toUpperCase()}** ${detectedBudget ? `under $${detectedBudget}` : ''} tailored for ${currentPersona !== 'all' ? currentPersona.toUpperCase() : 'general daily use'}. Prioritizing reliability, battery stamina, and performance value.`,
    questionsRequired: detectedBudget ? null : ["What is your preferred maximum budget ceiling?", "Are you locked into any particular brand ecosystem (Apple, Windows/Android, Sony)?"],
    
    primaryProduct,
    secondaryProduct,
    allMatches: results.products,
    
    buyingTips: [
      "Check manufacturer certified refurbished outlets for 15-20% discounts with full 1-year warranties.",
      "Verify screen anti-glare specs and warranty return periods (aim for 14-30 day window).",
      "Avoid overpaying for unnecessary base storage upgrades when cloud/external SSD storage is cheaper."
    ],
    
    accessories: primaryProduct ? primaryProduct.accessories : [],
    
    finalRecommendation: primaryProduct 
      ? `If I had your exact requirements, I would choose **${primaryProduct.name}** because it achieves a **${primaryProduct.overallScore}/100 Overall Score**, has an expected lifespan of **${primaryProduct.expectedLifespan}**, and provides unmatched build quality (${primaryProduct.buildQuality}).`
      : 'Select a product category to get your tailored recommendation.',
    
    alternativeOptions: secondaryProduct 
      ? `If you want to save extra cash while maintaining peak features, **${secondaryProduct.name}** (Refurbished/Value pick at $${secondaryProduct.price}) is your best alternative.`
      : 'Check refurbished listings for previous generation flagships.',
      
    conclusion: 'Making an informed purchasing decision comes down to matching your daily usage pattern rather than chasing marketing specs. You are protected by full warranty policies on all top recommendations!'
  };
}
