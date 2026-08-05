import React from 'react';
import { X, Lightbulb, ShoppingCart, ShieldCheck, CheckSquare, Sparkles, Tag } from 'lucide-react';

export default function BuyingAdviceModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(10px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }} className="animate-fade-in" onClick={onClose}>

      <div 
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          background: 'var(--bg-card)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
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

        {/* Modal Header */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
          <img src={product.image} alt={product.name} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />
          <div>
            <span className="badge badge-primary" style={{ marginBottom: '4px' }}>Buying Guide & Accessories</span>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>{product.name}</h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--primary)', fontWeight: 700 }}>Starting Price: ${product.price}</div>
          </div>
        </div>

        {/* Section 1: Buying Advice & Insider Tips */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', marginBottom: '12px' }}>
            <Lightbulb size={18} /> Important Buying Advice & Tips
          </h3>
          <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '16px', borderRadius: '14px' }}>
            <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-main)' }}>
              {product.buyingTips.map((tip, idx) => (
                <li key={idx}><strong>Tip {idx + 1}:</strong> {tip}</li>
              ))}
              <li><strong>Pre-Purchase Check:</strong> Always verify return window policies (aim for 14-30 day hassle-free returns) and check for bundled protection plans.</li>
            </ul>
          </div>
        </div>

        {/* Section 2: Suggested Essential Accessories */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: '#a5b4fc', marginBottom: '12px' }}>
            <ShoppingCart size={18} /> Recommended Accessories
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
            {product.accessories.map((acc, index) => (
              <div 
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-color)',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{acc.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{acc.reason}</div>
                </div>
                <span className="badge badge-emerald" style={{ whiteSpace: 'nowrap' }}>{acc.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Pre-Checkout Checklist */}
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', marginBottom: '12px' }}>
            <CheckSquare size={18} /> Smart Buyer Checklist
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
              <ShieldCheck size={16} color="#34d399" /> Official Manufacturer Warranty Included ({product.warranty})
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
              <Tag size={16} color="#fbbf24" /> Price match policy verified
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
