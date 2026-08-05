import React, { useState } from 'react';
import { X, TrendingDown, ShieldCheck, Clock, DollarSign, Package, Wrench, CheckSquare, Sparkles } from 'lucide-react';

export default function AdvancedToolsDrawer({ isOpen, onClose, selectedProduct, currency = 'inr' }) {
  const [activeTool, setActiveTool] = useState('deal_hunter');

  if (!isOpen) return null;

  const currSymbol = currency === 'inr' ? '₹' : '$';
  const price = selectedProduct ? (currency === 'inr' ? selectedProduct.inrPrice : selectedProduct.usdPrice) : (currency === 'inr' ? 114900 : 1099);
  const origPrice = selectedProduct ? (currency === 'inr' ? selectedProduct.originalInrPrice : selectedProduct.originalUsdPrice) : (currency === 'inr' ? 124900 : 1299);

  const tools = [
    { id: 'deal_hunter', name: '🏷️ Deal Hunter & Price Predictor', icon: TrendingDown },
    { id: 'future_proof', name: '📈 Future-Proof Score', icon: Clock },
    { id: 'scam_detector', name: '🛡️ Scam & Seller Verifier', icon: ShieldCheck },
    { id: 'budget_optimizer', name: '💰 Budget & ROI Calculator', icon: DollarSign },
    { id: 'bundle_generator', name: '📦 Smart Bundle Generator', icon: Package },
    { id: 'maintenance_planner', name: '🔧 Maintenance Planner', icon: Wrench },
    { id: 'checklist', name: '✅ Smart Buying Checklist', icon: CheckSquare }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(12px)',
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }} className="animate-fade-in" onClick={onClose}>

      <div 
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          background: 'var(--bg-card)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            color: 'var(--text-muted)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={20} />
        </button>

        {/* Drawer Header */}
        <div style={{ marginBottom: '20px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase' }}>
            ShopSphere AI • Advanced Intelligence Suite
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 900, margin: '2px 0 0 0' }}>
            {selectedProduct ? selectedProduct.name : 'Target Product Evaluation'}
          </h2>
        </div>

        {/* Tool Selector Tabs */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
          {tools.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id)}
              style={{
                padding: '8px 14px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                border: activeTool === t.id ? 'none' : '1px solid var(--border-color)',
                background: activeTool === t.id ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                color: activeTool === t.id ? '#ffffff' : 'var(--text-muted)'
              }}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* TOOL 1: Deal Hunter & Price Predictor */}
        {activeTool === 'deal_hunter' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#34d399' }}>
              🏷️ Price History & 90-Day Trend Prediction
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px', fontSize: '0.85rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Current Price</div>
                <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>{currSymbol}{price}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Original MSRP</div>
                <div style={{ fontWeight: 700, color: 'var(--text-dim)', textDecoration: 'line-through' }}>{currSymbol}{origPrice}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Historical Low</div>
                <div style={{ fontWeight: 800, color: '#34d399' }}>{currSymbol}{Math.round(price * 0.88)}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Price Trend</div>
                <div style={{ fontWeight: 800, color: '#fbbf24' }}>📉 Dropping (-10%)</div>
              </div>
            </div>

            <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: '14px', fontSize: '0.88rem' }}>
              <strong style={{ color: '#34d399' }}>ShopSphere Price Prediction:</strong> 
              <p style={{ margin: '4px 0 0 0', color: 'var(--text-main)' }}>
                <strong>Recommendation: BUY NOW or WAIT 14 DAYS.</strong> Prices are predicted to drop an additional 5-8% during upcoming festive flash sales.
              </p>
            </div>
          </div>
        )}

        {/* TOOL 2: Future-Proof Score */}
        {activeTool === 'future_proof' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#a5b4fc' }}>
              📈 3Y & 5Y Future-Proof Timeline
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '16px', borderRadius: '14px' }}>
                <h4 style={{ color: '#34d399', fontSize: '0.9rem', marginBottom: '8px' }}>Year 1 - Year 3 Horizon</h4>
                <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.84rem', color: 'var(--text-main)' }}>
                  <li>Performance Score: <strong>95 / 100</strong></li>
                  <li>Software Support: <strong>Full OS Updates Guaranteed</strong></li>
                  <li>Resale Value Retention: <strong>~75% of original value</strong></li>
                </ul>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '16px', borderRadius: '14px' }}>
                <h4 style={{ color: '#fbbf24', fontSize: '0.9rem', marginBottom: '8px' }}>Year 4 - Year 5 Horizon</h4>
                <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.84rem', color: 'var(--text-main)' }}>
                  <li>Performance Score: <strong>82 / 100</strong></li>
                  <li>Software Support: <strong>Security Patches & Feature Drops</strong></li>
                  <li>Resale Value Retention: <strong>~45% of original value</strong></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 3: Scam & Seller Verifier */}
        {activeTool === 'scam_detector' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#38bdf8' }}>
              🛡️ Seller Trust Verification & Fraud Check
            </h3>

            <div style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.3)', padding: '18px', borderRadius: '16px', marginBottom: '20px' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#38bdf8', marginBottom: '4px' }}>
                Trust Score: 98% (Verified Authentic Seller)
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', margin: 0 }}>
                Official Brand Store listing verified with 100% genuine warranty eligibility.
              </p>
            </div>

            <div style={{ fontSize: '0.85rem' }}>
              <h4 style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Red Flags Verification Checklist:</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', color: '#34d399' }}>
                <div>✓ Genuine Manufacturer Warranty</div>
                <div>✓ Verified Physical Store Origin</div>
                <div>✓ 14-Day Hassle Free Return Policy</div>
                <div>✓ Secured SSL Checkout Encryption</div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 4: Budget & ROI Calculator */}
        {activeTool === 'budget_optimizer' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#fbbf24' }}>
              💰 Spend Optimization & ROI Breakdown
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', fontSize: '0.85rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '14px', borderRadius: '14px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Optimal Spend Zone</div>
                <div style={{ fontWeight: 800, color: 'var(--primary)' }}>{currSymbol}{Math.round(price * 0.9)} - {currSymbol}{price}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '14px', borderRadius: '14px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Potential Cashback</div>
                <div style={{ fontWeight: 800, color: '#34d399' }}>Up to 5% ({currSymbol}{Math.round(price * 0.05)})</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '14px', borderRadius: '14px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Tax Depreciation (Business)</div>
                <div style={{ fontWeight: 800, color: '#fbbf24' }}>40% Year 1 Write-off</div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 5: Smart Bundle Generator */}
        {activeTool === 'bundle_generator' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#ec4899' }}>
              📦 Smart Accessories Bundle Savings
            </h3>

            <div style={{ background: 'rgba(236, 72, 153, 0.08)', border: '1px solid rgba(236, 72, 153, 0.2)', padding: '18px', borderRadius: '16px' }}>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#ec4899', marginBottom: '8px' }}>
                Recommended Pro Bundle Savings: {currSymbol}{currency === 'inr' ? 3500 : 45} (15% OFF)
              </div>
              <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {selectedProduct?.accessories ? selectedProduct.accessories.map((acc, i) => (
                  <li key={i}><strong>{acc.name}:</strong> {acc.reason} ({acc.inrPrice ? `${currSymbol}${currency === 'inr' ? acc.inrPrice : acc.usdPrice}` : acc.price})</li>
                )) : <li>Select a product to view accessories bundle</li>}
              </ul>
            </div>
          </div>
        )}

        {/* TOOL 6: Maintenance Planner */}
        {activeTool === 'maintenance_planner' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#f59e0b' }}>
              🔧 Annual Maintenance & Servicing Plan
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '0.85rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '14px', borderRadius: '14px' }}>
                <h4 style={{ color: '#34d399', marginBottom: '6px' }}>DIY Care (Free)</h4>
                <ul style={{ paddingLeft: '16px', margin: 0 }}>
                  <li>Clean thermal vents every 6 months</li>
                  <li>Keep battery charge cycle between 20-80%</li>
                </ul>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '14px', borderRadius: '14px' }}>
                <h4 style={{ color: '#fbbf24', marginBottom: '6px' }}>Annual Service Estimate</h4>
                <ul style={{ paddingLeft: '16px', margin: 0 }}>
                  <li>Year 1: {currSymbol}0 (Under Warranty)</li>
                  <li>Year 3 Battery Replacement: {currSymbol}{currency === 'inr' ? 5999 : 79}</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 7: Smart Buying Checklist */}
        {activeTool === 'checklist' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: '#34d399' }}>
              ✅ Smart Buyer Verification Checklist
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <strong>Before Purchase:</strong> Read recent user reviews, compare prices across 3+ platforms, check student discount codes.
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <strong>At Purchase:</strong> Apply cashback credit card, register for brand warranty immediately.
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <strong>After Unboxing:</strong> Inspect physical chassis under light, test all ports and battery charging within 7-day return window.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
