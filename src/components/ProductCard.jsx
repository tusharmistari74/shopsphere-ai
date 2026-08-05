import React from 'react';
import { Star, CheckCircle, XCircle, ShieldCheck, Zap, Battery, Sparkles, ShoppingBag, Lightbulb, Plus, Check, TrendingDown, Clock, Wrench } from 'lucide-react';

export default function ProductCard({ product, onSelectDetails, isHighlighted = false, isPinned = false, onTogglePin, currency = 'inr' }) {
  if (!product) return null;

  const currSymbol = currency === 'inr' ? '₹' : '$';
  const displayPrice = currency === 'inr' ? (product.inrPrice || product.price * 80) : (product.usdPrice || product.price);
  const displayOrigPrice = currency === 'inr' ? (product.originalInrPrice || (product.originalPrice ? product.originalPrice * 80 : null)) : product.originalPrice;
  const displayRefurbPrice = currency === 'inr' ? product.refurbishedInrPrice : product.refurbishedUsdPrice;

  return (
    <div 
      className="interactive-card animate-fade-in"
      style={{
        padding: '24px',
        border: isHighlighted ? '2px solid var(--primary)' : '1px solid var(--border-color)',
        boxShadow: isHighlighted ? '0 0 35px rgba(99, 102, 241, 0.4)' : 'var(--shadow-subtle)',
        background: isHighlighted ? 'linear-gradient(180deg, rgba(99, 102, 241, 0.12) 0%, var(--bg-card) 100%)' : 'var(--bg-card)'
      }}
    >
      {/* Top Banner Badges */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product.isOverallBest && (
            <span className="badge badge-emerald">
              <Sparkles size={12} /> Overall Top Choice
            </span>
          )}
          {product.isBestValue && (
            <span className="badge badge-amber">
              <Zap size={12} /> Best Value Pick
            </span>
          )}
          {product.dealBadge && (
            <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>
              {product.dealBadge}
            </span>
          )}
        </div>

        {/* Compare Shelf Toggle Button */}
        {onTogglePin && (
          <button 
            onClick={() => onTogglePin(product)}
            className="btn-secondary"
            style={{
              padding: '4px 10px',
              fontSize: '0.75rem',
              borderRadius: '20px',
              background: isPinned ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
              color: isPinned ? '#34d399' : 'var(--text-muted)',
              borderColor: isPinned ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-color)'
            }}
          >
            {isPinned ? <Check size={12} /> : <Plus size={12} />}
            <span>{isPinned ? 'Pinned' : 'Compare'}</span>
          </button>
        )}
      </div>

      {/* Main Grid: Image + Details + Overall Score Badge */}
      <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr 75px', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
        
        {/* Product Photo */}
        <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', height: '120px', width: '130px', background: '#000', border: '1px solid var(--border-color)' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{
            position: 'absolute',
            bottom: '6px',
            right: '6px',
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(4px)',
            padding: '2px 8px',
            borderRadius: '12px',
            color: '#fbbf24',
            fontWeight: 800,
            fontSize: '0.78rem',
            display: 'flex',
            alignItems: 'center',
            gap: '3px'
          }}>
            <Star size={12} fill="#fbbf24" color="#fbbf24" />
            {product.rating}
          </div>
        </div>

        {/* Title & Pricing */}
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 6px 0', lineHeight: 1.3 }}>
            {product.name}
          </h3>
          
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '-0.02em' }}>
              {currSymbol}{typeof displayPrice === 'number' ? displayPrice.toLocaleString() : displayPrice}
            </span>
            {displayOrigPrice && (
              <span style={{ fontSize: '0.88rem', color: 'var(--text-dim)', textDecoration: 'line-through' }}>
                {currSymbol}{typeof displayOrigPrice === 'number' ? displayOrigPrice.toLocaleString() : displayOrigPrice}
              </span>
            )}
            {displayRefurbPrice && (
              <span style={{ fontSize: '0.76rem', color: '#38bdf8', fontWeight: 700, background: 'rgba(6, 182, 212, 0.12)', padding: '2px 6px', borderRadius: '6px' }}>
                Refurbished: {currSymbol}{typeof displayRefurbPrice === 'number' ? displayRefurbPrice.toLocaleString() : displayRefurbPrice}
              </span>
            )}
          </div>

          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            <strong>Best For:</strong> {product.bestFor}
          </p>
        </div>

        {/* Glowing Score Badge */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(16, 185, 129, 0.2))',
          border: '1px solid var(--border-highlight)',
          borderRadius: '16px',
          padding: '10px 6px',
          textAlign: 'center',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#34d399', lineHeight: 1 }}>
            {product.overallScore || 95}
          </div>
          <div style={{ fontSize: '0.62rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '3px' }}>
            Overall
          </div>
        </div>

      </div>

      {/* Metrics Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '20px', fontSize: '0.78rem', background: 'rgba(0,0,0,0.25)', padding: '10px 14px', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
          <Clock size={14} color="#a5b4fc" />
          <span>Life: <strong>{product.expectedLifespan || '5 Years'}</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
          <Wrench size={14} color="#fbbf24" />
          <span>Repair: <strong>{product.repairabilityScore || '7.0'}/10</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
          <ShieldCheck size={14} color="#34d399" />
          <span>Support: <strong>{product.softwareSupport || '5+ Yrs'}</strong></span>
        </div>
      </div>

      {/* Pros & Cons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
        <div style={{ background: 'rgba(16, 185, 129, 0.06)', padding: '12px 14px', borderRadius: '14px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 700, fontSize: '0.78rem', marginBottom: '8px', textTransform: 'uppercase' }}>
            <CheckCircle size={14} /> Key Advantages
          </div>
          <ul style={{ paddingLeft: '14px', margin: 0, fontSize: '0.82rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {product.advantages.slice(0, 3).map((adv, i) => (
              <li key={i}>{adv}</li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'rgba(239, 68, 68, 0.06)', padding: '12px 14px', borderRadius: '14px', border: '1px solid rgba(239, 68, 68, 0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f87171', fontWeight: 700, fontSize: '0.78rem', marginBottom: '8px', textTransform: 'uppercase' }}>
            <XCircle size={14} /> Limitations
          </div>
          <ul style={{ paddingLeft: '14px', margin: 0, fontSize: '0.82rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {product.disadvantages.slice(0, 3).map((dis, i) => (
              <li key={i}>{dis}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Assessment */}
      <div style={{
        background: 'rgba(99, 102, 241, 0.1)',
        borderLeft: '4px solid var(--primary)',
        padding: '12px 16px',
        borderRadius: '0 12px 12px 0',
        marginBottom: '20px',
        fontSize: '0.86rem',
        lineHeight: '1.4'
      }}>
        <strong style={{ color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
          <Lightbulb size={14} /> ShopSphere Assessment:
        </strong>
        <span style={{ color: 'var(--text-main)' }}>
          Top overall choice with high repairability index ({product.repairabilityScore}/10) and long software support ({product.softwareSupport}).
        </span>
      </div>

      {/* Action Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Battery: <strong style={{ color: 'var(--text-main)' }}>{product.batteryLife}</strong>
        </div>
        <button 
          onClick={() => onSelectDetails && onSelectDetails(product)}
          className="btn-primary"
          style={{ padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <ShoppingBag size={14} /> Buying Tips & Accessories
        </button>
      </div>

    </div>
  );
}
