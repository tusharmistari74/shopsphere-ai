import React, { useState } from 'react';
import { Sliders, Sparkles, Check, ArrowRight, ArrowLeft, RefreshCw, DollarSign, Target, Award } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/mockProducts';
import { getRecommendations } from '../services/recommendationEngine';
import ProductCard from './ProductCard';
import ComparisonTable from './ComparisonTable';

export default function ProductFinderWizard({ onSelectDetails }) {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('laptops');
  const [budget, setBudget] = useState(1200);
  const [priority, setPriority] = useState('balanced');
  const [results, setResults] = useState(null);

  const priorities = [
    { id: 'balanced', label: 'Best Overall Balance', desc: 'Highest rated overall quality & features' },
    { id: 'value', label: 'Maximum Value for Money', desc: 'Best price-to-performance ratio' },
    { id: 'battery', label: 'Longest Battery Life', desc: 'All-day endurance priority' },
    { id: 'premium', label: 'Top Performance & Build', desc: 'No-compromise premium craftsmanship' }
  ];

  const handleGenerate = () => {
    const recs = getRecommendations({
      category: selectedCategory,
      maxBudget: budget
    });

    setResults(recs);
    setStep(4); // Results step
  };

  const handleReset = () => {
    setStep(1);
    setResults(null);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '28px' }}>
      
      {/* Wizard Step Progress Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={22} color="var(--primary)" /> Smart Product Finder Wizard
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Configure your exact requirements in 3 easy steps
          </p>
        </div>

        {step < 4 && (
          <div style={{ display: 'flex', gap: '8px' }}>
            {[1, 2, 3].map(s => (
              <div 
                key={s} 
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  background: step === s ? 'var(--primary)' : step > s ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)',
                  color: step === s ? '#ffffff' : step > s ? '#34d399' : 'var(--text-muted)',
                  border: step === s ? 'none' : '1px solid var(--border-color)'
                }}
              >
                {step > s ? <Check size={16} /> : s}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* STEP 1: Select Category */}
      {step === 1 && (
        <div className="animate-fade-in">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }}>
            Step 1: What category are you shopping for?
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {PRODUCT_CATEGORIES.filter(c => c.id !== 'all').map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="interactive-card"
                  style={{
                    padding: '20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--primary)' : 'var(--border-color)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.12)' : 'var(--bg-card)'
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: isSelected ? '#a5b4fc' : 'var(--text-main)' }}>
                    {cat.name}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={() => setStep(2)} className="btn-primary">
              Next Step: Set Budget <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Budget Slider */}
      {step === 2 && (
        <div className="animate-fade-in">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }}>
            Step 2: What is your target budget limit?
          </h3>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)', marginBottom: '28px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '8px' }}>
              ${budget}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Max budget ceiling for recommended options
            </p>

            <input 
              type="range"
              min="100"
              max="2000"
              step="50"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{ width: '100%', maxWidth: '500px', accentColor: 'var(--primary)', height: '8px', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setStep(1)} className="btn-secondary">
              <ArrowLeft size={16} /> Back
            </button>
            <button onClick={() => setStep(3)} className="btn-primary">
              Next Step: Priorities <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Select Priorities */}
      {step === 3 && (
        <div className="animate-fade-in">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }}>
            Step 3: What is your primary priority?
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {priorities.map(p => {
              const isSelected = priority === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setPriority(p.id)}
                  className="interactive-card"
                  style={{
                    padding: '20px',
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--primary)' : 'var(--border-color)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.12)' : 'var(--bg-card)'
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '4px', color: isSelected ? '#a5b4fc' : 'var(--text-main)' }}>
                    {p.label}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setStep(2)} className="btn-secondary">
              <ArrowLeft size={16} /> Back
            </button>
            <button onClick={handleGenerate} className="btn-primary" style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
              <Sparkles size={18} /> Find My Best Match
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Results Display */}
      {step === 4 && results && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>
                Matched Recommendations ({results.count} items)
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                Based on: <strong>{selectedCategory.toUpperCase()}</strong> under <strong>${budget}</strong>
              </p>
            </div>
            <button onClick={handleReset} className="btn-secondary" style={{ fontSize: '0.82rem' }}>
              <RefreshCw size={14} /> Start Over
            </button>
          </div>

          {results.budgetTooLow ? (
            <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '20px', borderRadius: '16px', marginBottom: '24px' }}>
              <h4 style={{ color: '#f87171', margin: '0 0 8px 0' }}>⚠️ Budget Constraint Notice</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>
                Your set budget of <strong>${budget}</strong> is below the entry price of <strong>${results.minimumPriceInCategory}</strong> for quality {selectedCategory}. Here are the closest high-value options:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginTop: '16px' }}>
                {results.budgetAlternatives.map(alt => (
                  <ProductCard key={alt.id} product={alt} onSelectDetails={onSelectDetails} />
                ))}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {results.overallBest && (
                <div>
                  <h4 style={{ fontSize: '0.88rem', color: '#34d399', textTransform: 'uppercase', marginBottom: '10px' }}>
                    🏆 Top Rated Recommendation
                  </h4>
                  <ProductCard product={results.overallBest} onSelectDetails={onSelectDetails} isHighlighted={true} />
                </div>
              )}

              {results.products.length > 1 && (
                <ComparisonTable products={results.products} onSelectProduct={onSelectDetails} />
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
