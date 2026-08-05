import React from 'react';
import { ShoppingBag, Bot, Sliders, BarChart3, Sun, Moon, Sparkles, ShieldCheck, User } from 'lucide-react';
import { USER_PERSONAS } from '../data/mockProducts';

export default function Header({ activeTab, setActiveTab, theme, toggleTheme, activePersona, setActivePersona, pinnedCount = 0 }) {
  const tabs = [
    { id: 'chat', label: 'ShopSphere AI Consultant', icon: Bot },
    { id: 'wizard', label: 'Product Finder Wizard', icon: Sliders },
    { id: 'compare', label: 'Comparison Matrix', icon: BarChart3 },
    { id: 'catalog', label: 'Browse Products', icon: ShoppingBag },
  ];

  return (
    <header className="glass-panel" style={{ position: 'sticky', top: '12px', zIndex: 50, margin: '16px auto', width: 'calc(100% - 32px)', maxWidth: '1280px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('chat')}>
          <div style={{
            background: 'linear-gradient(135deg, hsl(248, 90%, 66%), hsl(280, 90%, 60%))',
            padding: '11px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)'
          }}>
            <Sparkles size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 900, margin: 0, letterSpacing: '-0.03em' }}>
                ShopSphere <span className="gradient-text">AI</span>
              </h1>
              <span className="badge badge-emerald" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                <ShieldCheck size={12} /> AI Consultant v3.0
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Personalized Purchasing Intelligence & Unbiased Guidance
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.25)', padding: '5px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  borderRadius: '12px',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  background: isActive ? 'linear-gradient(135deg, hsl(248, 90%, 66%), hsl(275, 90%, 58%))' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: isActive ? '0 4px 15px rgba(99, 102, 241, 0.4)' : 'none'
                }}
              >
                <Icon size={16} color={isActive ? '#ffffff' : 'var(--text-muted)'} />
                <span>{tab.label}</span>
                {tab.id === 'compare' && pinnedCount > 0 && (
                  <span style={{
                    background: '#10b981',
                    color: '#ffffff',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    borderRadius: '10px',
                    padding: '2px 6px',
                    marginLeft: '4px'
                  }}>
                    {pinnedCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Persona Profile & Theme Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* Persona Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.2)', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <User size={14} color="var(--primary)" />
            <select
              value={activePersona}
              onChange={(e) => setActivePersona(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-main)',
                fontSize: '0.82rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              {USER_PERSONAS.map(p => (
                <option key={p.id} value={p.id} style={{ background: 'var(--bg-card)', color: 'var(--text-main)' }}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={toggleTheme}
            className="btn-secondary"
            title="Toggle Light/Dark Theme"
            style={{ padding: '10px 14px', borderRadius: '14px' }}
          >
            {theme === 'dark' ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#6366f1" />}
          </button>
        </div>

      </div>
    </header>
  );
}
