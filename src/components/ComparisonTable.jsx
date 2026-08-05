import React, { useState } from 'react';
import { Sparkles, Trophy, Zap, ShieldCheck, Battery, ChevronDown, ChevronUp, Check, Star } from 'lucide-react';

export default function ComparisonTable({ products, onSelectProduct, pinnedIds = [], onTogglePin }) {
  const [showFullSpecs, setShowFullSpecs] = useState(true);
  const [sortBy, setSortBy] = useState('rating');

  if (!products || products.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>No products selected for comparison yet!</p>
      </div>
    );
  }

  // Sort products based on active sort criteria
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'rating') return (b.rating || 9.5) - (a.rating || 9.5);
    if (sortBy === 'value') return b.valueForMoneyScore - a.valueForMoneyScore;
    if (sortBy === 'battery') return (b.batteryScore || 80) - (a.batteryScore || 80);
    return 0;
  });

  const topChoice = sortedProducts.find(p => p.isOverallBest) || sortedProducts[0];

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '28px', overflow: 'hidden' }}>
      
      {/* Header Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 900, margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={22} color="var(--primary)" /> Side-by-Side Comparison Matrix
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Compare price, specs, battery performance, and value scores side-by-side
          </p>
        </div>

        {/* Sort Controls */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort Matrix By:</span>
          {[
            { id: 'rating', label: '⭐ Rating' },
            { id: 'price', label: '💵 Price (Low to High)' },
            { id: 'value', label: '🔥 Best Value' },
            { id: 'battery', label: '🔋 Battery Score' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setSortBy(btn.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '10px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: sortBy === btn.id ? 'none' : '1px solid var(--border-color)',
                background: sortBy === btn.id ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                color: sortBy === btn.id ? '#ffffff' : 'var(--text-muted)'
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Winner Spotlight Banner */}
      {topChoice && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(99, 102, 241, 0.15))',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          padding: '18px 24px',
          borderRadius: '20px',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          boxShadow: 'var(--shadow-emerald)'
        }}>
          <div style={{
            background: 'var(--accent-emerald)',
            color: '#ffffff',
            padding: '14px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)'
          }}>
            <Trophy size={28} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                🏆 Winner Spotlight: Highest Overall Recommendation
              </span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '2px 0 4px 0' }}>{topChoice.name}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-main)', margin: 0 }}>
              Scored <strong>{topChoice.rating || '9.6'}/10 overall</strong> with exceptional battery endurance ({topChoice.batteryLife}) and build quality ({topChoice.buildQuality}).
            </p>
          </div>
        </div>
      )}

      {/* Interactive Main Comparison Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.3)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <th style={{ padding: '14px 16px', borderRadius: '12px 0 0 12px' }}>Product</th>
              <th style={{ padding: '14px 16px' }}>Price</th>
              <th style={{ padding: '14px 16px' }}>Overall Rating</th>
              <th style={{ padding: '14px 16px' }}>Performance & Battery</th>
              <th style={{ padding: '14px 16px' }}>Best Feature</th>
              <th style={{ padding: '14px 16px', borderRadius: '0 12px 12px 0' }}>Value Score</th>
            </tr>
          </thead>
          <tbody>
            {sortedProducts.map((prod, index) => {
              const isWinner = prod.id === topChoice?.id;
              const isPinned = pinnedIds.includes(prod.id);
              return (
                <tr 
                  key={prod.id}
                  style={{
                    background: isWinner ? 'rgba(99, 102, 241, 0.08)' : index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                    borderBottom: '1px solid var(--border-color)',
                    transition: 'background 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onClick={() => onSelectProduct && onSelectProduct(prod)}
                >
                  <td style={{ padding: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img src={prod.image} alt={prod.name} style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ color: 'var(--text-main)', fontSize: '0.94rem' }}>{prod.name}</div>
                      {isWinner && <span className="badge badge-emerald" style={{ fontSize: '0.65rem', marginTop: '4px' }}>Top Winner</span>}
                    </div>
                  </td>

                  <td style={{ padding: '16px', fontWeight: 900, color: 'var(--primary)', fontSize: '1.05rem' }}>
                    ${prod.price}
                  </td>

                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: '#fbbf24', fontSize: '0.95rem' }}>
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span>{prod.rating || '9.6'} / 10</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px', width: '220px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.76rem' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                          <span>Perf:</span> <strong>{prod.performanceScore || 90}%</strong>
                        </div>
                        <div className="progress-bar-bg">
                          <div className="progress-bar-fill" style={{ width: `${prod.performanceScore || 90}%`, background: '#6366f1' }}></div>
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                          <span>Batt:</span> <strong>{prod.batteryScore || 85}%</strong>
                        </div>
                        <div className="progress-bar-bg">
                          <div className="progress-bar-fill" style={{ width: `${prod.batteryScore || 85}%`, background: '#10b981' }}></div>
                        </div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '240px' }}>
                    {prod.keyFeatures[0]}
                  </td>

                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 800, color: prod.isBestValue ? '#34d399' : 'var(--text-main)', fontSize: '0.95rem' }}>
                        {prod.valueForMoneyScore}/10
                      </span>
                      {prod.isBestValue && <span className="badge badge-amber" style={{ fontSize: '0.65rem' }}>Best Value</span>}
                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expanded Specifications Table */}
      {showFullSpecs && (
        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }} className="animate-fade-in">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '18px' }}>Detailed Specification Matrix</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ background: 'rgba(0,0,0,0.3)', textTransform: 'uppercase', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left' }}>Feature</th>
                  {sortedProducts.map(p => (
                    <th key={p.id} style={{ padding: '12px 16px', textAlign: 'left', minWidth: '200px' }}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--text-muted)' }}>Build Quality</td>
                  {sortedProducts.map(p => (
                    <td key={p.id} style={{ padding: '14px 16px', color: 'var(--text-main)' }}>{p.buildQuality}</td>
                  ))}
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--text-muted)' }}>Battery Endurance</td>
                  {sortedProducts.map(p => (
                    <td key={p.id} style={{ padding: '14px 16px', color: '#34d399', fontWeight: 600 }}>{p.batteryLife}</td>
                  ))}
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--text-muted)' }}>Warranty</td>
                  {sortedProducts.map(p => (
                    <td key={p.id} style={{ padding: '14px 16px', color: 'var(--text-main)' }}>{p.warranty}</td>
                  ))}
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--text-muted)' }}>Top Advantage</td>
                  {sortedProducts.map(p => (
                    <td key={p.id} style={{ padding: '14px 16px', color: '#34d399' }}>✓ {p.advantages[0]}</td>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--text-muted)' }}>Key Limitation</td>
                  {sortedProducts.map(p => (
                    <td key={p.id} style={{ padding: '14px 16px', color: '#f87171' }}>✗ {p.disadvantages[0]}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
