import React from 'react';
import { Layers, X, Sparkles, ArrowRight, Trash2 } from 'lucide-react';

export default function CompareShelfDrawer({ pinnedProducts, onRemovePinned, onOpenCompareMatrix, onClearAll }) {
  if (!pinnedProducts || pinnedProducts.length === 0) return null;

  return (
    <div 
      className="animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 90,
        width: 'calc(100% - 48px)',
        maxWidth: '850px',
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--border-highlight)',
        borderRadius: '24px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(99, 102, 241, 0.3)',
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}
    >
      {/* Title & Count */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '12px', display: 'flex' }}>
          <Layers size={18} color="#ffffff" />
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>Compare Shelf</span>
            <span className="badge badge-emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
              {pinnedProducts.length} / 3 Items
            </span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
            Side-by-side spec evaluation
          </p>
        </div>
      </div>

      {/* Pinned Thumbnails */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        {pinnedProducts.map(prod => (
          <div 
            key={prod.id} 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.06)',
              padding: '6px 12px 6px 8px',
              borderRadius: '14px',
              border: '1px solid var(--border-color)'
            }}
          >
            <img src={prod.image} alt={prod.name} style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'cover' }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 600, maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {prod.name}
            </span>
            <button 
              onClick={() => onRemovePinned(prod.id)} 
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', padding: 0 }}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button onClick={onClearAll} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem' }} title="Clear shelf">
          <Trash2 size={14} />
        </button>
        <button onClick={onOpenCompareMatrix} className="btn-primary" style={{ padding: '9px 18px', fontSize: '0.86rem' }}>
          <Sparkles size={16} /> Compare Now <ArrowRight size={14} />
        </button>
      </div>

    </div>
  );
}
