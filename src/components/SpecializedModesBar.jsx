import React from 'react';
import { SPECIALIZED_MODES } from '../data/mockProducts';
import { Sparkles, GraduationCap, Gamepad2, Code, Video, Briefcase, Leaf, Gift, UserCheck } from 'lucide-react';

export default function SpecializedModesBar({ activeMode, setActiveMode, onOpenPersonalityQuiz }) {
  const iconMap = {
    Sparkles,
    GraduationCap,
    Gamepad2,
    Code,
    Video,
    Briefcase,
    Leaf,
    Gift
  };

  return (
    <div 
      className="glass-panel animate-fade-in"
      style={{
        margin: '0 auto 20px auto',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Specialized Modes:
        </span>
      </div>

      {/* Mode Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', flex: 1 }}>
        {SPECIALIZED_MODES.map(mode => {
          const Icon = iconMap[mode.icon] || Sparkles;
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: isActive ? 700 : 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                border: isActive ? `1px solid ${mode.color}` : '1px solid var(--border-color)',
                background: isActive ? `${mode.color}22` : 'rgba(255,255,255,0.03)',
                color: isActive ? '#ffffff' : 'var(--text-muted)',
                boxShadow: isActive ? `0 0 15px ${mode.color}44` : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <Icon size={14} color={isActive ? mode.color : 'var(--text-muted)'} />
              <span>{mode.name}</span>
            </button>
          );
        })}
      </div>

      {/* Personality Analyzer Trigger Button */}
      <button
        onClick={onOpenPersonalityQuiz}
        className="btn-primary"
        style={{
          padding: '6px 14px',
          fontSize: '0.8rem',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, hsl(280, 90%, 60%), hsl(320, 90%, 55%))',
          boxShadow: '0 0 15px rgba(236, 72, 153, 0.4)'
        }}
      >
        <UserCheck size={14} /> 🎭 Personality Quiz
      </button>

    </div>
  );
}
