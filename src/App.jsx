import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SpecializedModesBar from './components/SpecializedModesBar';
import AIAssistantChat from './components/AIAssistantChat';
import ProductFinderWizard from './components/ProductFinderWizard';
import ComparisonTable from './components/ComparisonTable';
import ProductCard from './components/ProductCard';
import BuyingAdviceModal from './components/BuyingAdviceModal';
import CompareShelfDrawer from './components/CompareShelfDrawer';
import PersonalityAnalyzerModal from './components/PersonalityAnalyzerModal';
import AdvancedToolsDrawer from './components/AdvancedToolsDrawer';
import { MOCK_PRODUCTS, PRODUCT_CATEGORIES } from './data/mockProducts';
import { Search, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [theme, setTheme] = useState('dark');
  const [activePersona, setActivePersona] = useState('all');
  const [activeMode, setActiveMode] = useState('standard');
  const [currency, setCurrency] = useState('inr'); // 'inr' or 'usd'
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  
  // Modals & Drawers
  const [isPersonalityQuizOpen, setIsPersonalityQuizOpen] = useState(false);
  const [isAdvancedToolsOpen, setIsAdvancedToolsOpen] = useState(false);

  // Pinned products for compare shelf
  const [pinnedProducts, setPinnedProducts] = useState([]);

  // Catalog view filters
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Toggle Pin for Compare Shelf
  const handleTogglePin = (product) => {
    if (pinnedProducts.some(p => p.id === product.id)) {
      setPinnedProducts(prev => prev.filter(p => p.id !== product.id));
    } else {
      if (pinnedProducts.length >= 3) {
        alert('You can compare up to 3 products at a time on the Compare Shelf.');
        return;
      }
      setPinnedProducts(prev => [...prev, product]);
    }
  };

  const handleRemovePinned = (id) => {
    setPinnedProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleClearAllPinned = () => {
    setPinnedProducts([]);
  };

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Filter products for Catalog view
  const filteredCatalog = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesPersona = activePersona === 'all' || (p.personas && p.personas.includes(activePersona));
    const matchesSearch = !searchQuery.trim() || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.bestFor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPersona && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Header Navigation */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        currency={currency}
        setCurrency={setCurrency}
        onOpenPersonalityQuiz={() => setIsPersonalityQuizOpen(true)}
        onOpenAdvancedTools={() => setIsAdvancedToolsOpen(true)}
        pinnedCount={pinnedProducts.length}
      />

      {/* Main Container */}
      <main className="container" style={{ flex: 1, paddingBottom: '100px' }}>
        
        {/* Specialized Shopping Modes Selector Bar */}
        <SpecializedModesBar 
          activeMode={activeMode}
          setActiveMode={setActiveMode}
          onOpenPersonalityQuiz={() => setIsPersonalityQuizOpen(true)}
        />

        {/* TAB 1: ShopSphere AI Consultant */}
        {activeTab === 'chat' && (
          <AIAssistantChat 
            onSelectDetails={(prod) => setSelectedProductDetails(prod)} 
            activePersona={activePersona}
            activeMode={activeMode}
            currency={currency}
            onOpenTools={() => setIsAdvancedToolsOpen(true)}
          />
        )}

        {/* TAB 2: Guided Product Finder Wizard */}
        {activeTab === 'wizard' && (
          <ProductFinderWizard 
            onSelectDetails={(prod) => setSelectedProductDetails(prod)} 
          />
        )}

        {/* TAB 3: Comparison Matrix */}
        {activeTab === 'compare' && (
          <ComparisonTable 
            products={pinnedProducts.length > 0 ? pinnedProducts : MOCK_PRODUCTS} 
            onSelectProduct={(prod) => setSelectedProductDetails(prod)} 
            pinnedIds={pinnedProducts.map(p => p.id)}
            onTogglePin={handleTogglePin}
            currency={currency}
          />
        )}

        {/* TAB 4: Browse All Products Catalog */}
        {activeTab === 'catalog' && (
          <div className="glass-panel animate-fade-in" style={{ padding: '28px' }}>
            
            {/* Search & Category Filter Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 900, margin: '0 0 4px 0' }}>Explore Product Catalog</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  Curated items with overall 100-point score ratings, repairability index & lifespan metrics
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text"
                    placeholder="Search catalog..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      padding: '9px 14px 9px 38px',
                      background: 'rgba(0,0,0,0.25)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '14px',
                      color: 'var(--text-main)',
                      fontSize: '0.88rem',
                      outline: 'none',
                      width: '240px'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px' }}>
              {PRODUCT_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    border: categoryFilter === cat.id ? 'none' : '1px solid var(--border-color)',
                    background: categoryFilter === cat.id ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                    color: categoryFilter === cat.id ? '#ffffff' : 'var(--text-muted)',
                    boxShadow: categoryFilter === cat.id ? '0 4px 12px rgba(99, 102, 241, 0.35)' : 'none'
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Product Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' }}>
              {filteredCatalog.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onSelectDetails={(prod) => setSelectedProductDetails(prod)} 
                  isPinned={pinnedProducts.some(p => p.id === product.id)}
                  onTogglePin={handleTogglePin}
                  currency={currency}
                />
              ))}
            </div>

          </div>
        )}

      </main>

      {/* Sticky Compare Shelf Drawer */}
      <CompareShelfDrawer 
        pinnedProducts={pinnedProducts}
        onRemovePinned={handleRemovePinned}
        onClearAll={handleClearAllPinned}
        onOpenCompareMatrix={() => setActiveTab('compare')}
      />

      {/* Personality Analyzer Modal */}
      {isPersonalityQuizOpen && (
        <PersonalityAnalyzerModal 
          onClose={() => setIsPersonalityQuizOpen(false)}
          onSelectPersonality={(pId) => setActivePersona(pId)}
        />
      )}

      {/* Advanced Intelligence Tools Drawer */}
      <AdvancedToolsDrawer 
        isOpen={isAdvancedToolsOpen}
        onClose={() => setIsAdvancedToolsOpen(false)}
        selectedProduct={selectedProductDetails}
        currency={currency}
      />

      {/* Buying Advice Modal popup */}
      {selectedProductDetails && (
        <BuyingAdviceModal 
          product={selectedProductDetails} 
          onClose={() => setSelectedProductDetails(null)} 
        />
      )}

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)', padding: '24px 0', marginTop: 'auto' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={16} color="#34d399" />
            <span><strong>ShopSphere AI Ecosystem:</strong> Zero-bias purchasing intelligence developed by Google AI Studio guidelines.</span>
          </div>
          <div>
            ShopSphere AI Platform v4.0 Ultimate
          </div>
        </div>
      </footer>

    </div>
  );
}
