import React, { useState } from 'react';
import { X, UserCheck, Sparkles, AlertTriangle, ShieldCheck, Check } from 'lucide-react';
import { SHOPPING_PERSONALITIES } from '../data/mockProducts';

export default function PersonalityAnalyzerModal({ onClose, onSelectPersonality }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const quizQuestions = [
    {
      question: "What is your primary goal when buying a new product?",
      options: [
        { label: "Getting the absolute maximum value per rupee/dollar spent", personality: 'budget_saver' },
        { label: "Getting the newest cutting-edge tech features available", personality: 'tech_enthusiast' },
        { label: "Getting top-tier craftsmanship, prestige, and premium feel", personality: 'premium_buyer' },
        { label: "Choosing eco-friendly, repairable, and sustainable products", personality: 'sustainability' }
      ]
    },
    {
      question: "How do you handle product research before making a purchase?",
      options: [
        { label: "Compare 10+ reviews, coupon codes, and historical deal charts", personality: 'budget_saver' },
        { label: "Watch tech breakdown videos, spec teardowns, and FPS benchmarks", personality: 'tech_enthusiast' },
        { label: "Focus on academic/professional utility for school or work", personality: 'student' },
        { label: "Check color accuracy, render speeds, and project bandwidth", personality: 'creative' }
      ]
    },
    {
      question: "Which feature is most non-negotiable for your daily use?",
      options: [
        { label: "Rock-solid reliability, battery life, and durability", personality: 'business' },
        { label: "High graphics performance, low latency, and cooling", personality: 'gamer' },
        { label: "Clean simplicity with zero bloated extra features", personality: 'minimalist' },
        { label: "High overall value score with full warranty coverage", personality: 'budget_saver' }
      ]
    }
  ];

  const handleSelectOption = (personalityId) => {
    const newAnswers = [...answers, personalityId];
    setAnswers(newAnswers);

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate winner
      const counts = {};
      newAnswers.forEach(p => counts[p] = (counts[p] || 0) + 1);
      const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
      const topId = sorted[0] || 'budget_saver';
      const secondaryId = sorted[1] || 'tech_enthusiast';

      const primary = SHOPPING_PERSONALITIES.find(p => p.id === topId) || SHOPPING_PERSONALITIES[0];
      const secondary = SHOPPING_PERSONALITIES.find(p => p.id === secondaryId) || SHOPPING_PERSONALITIES[1];

      setResult({
        primaryType: primary.name,
        confidence: 94,
        secondaryType: secondary.name,
        style: primary.desc,
        pitfalls: 'Overpaying for unneeded features or missing warranty return windows.',
        approach: `Tailoring spec benchmarks, discount timing alerts, and value scores specifically for ${primary.name}.`,
        personalityId: topId
      });
    }
  };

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
          maxWidth: '680px',
          padding: '32px',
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

        {!result ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Sparkles size={20} color="var(--primary)" />
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase' }}>
                Shopping Personality Profiler
              </span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: '20px' }}>
              Question {currentQuestion + 1} of {quizQuestions.length}
            </h2>

            <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text-main)' }}>
              {quizQuestions[currentQuestion].question}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quizQuestions[currentQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.personality)}
                  className="btn-secondary"
                  style={{
                    padding: '14px 18px',
                    textAlign: 'left',
                    justifyContent: 'flex-start',
                    fontSize: '0.92rem',
                    borderRadius: '14px'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.15), rgba(99, 102, 241, 0.15))', border: '1px solid rgba(236, 72, 153, 0.3)', padding: '20px', borderRadius: '20px', marginBottom: '24px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#ec4899', textTransform: 'uppercase', marginBottom: '6px' }}>
                🎭 SHOPPING PERSONALITY ANALYSIS REPORT
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: '0 0 12px 0' }}>
                Primary Type: <span className="gradient-text">{result.primaryType}</span>
              </h2>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                <span>Confidence: <strong style={{ color: '#34d399' }}>{result.confidence}%</strong></span>
                <span>Secondary: <strong style={{ color: '#a5b4fc' }}>{result.secondaryType}</strong></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                <div><strong>Shopping Style:</strong> {result.style}</div>
                <div style={{ color: '#f87171' }}><strong>Potential Pitfalls:</strong> {result.pitfalls}</div>
                <div style={{ color: '#34d399' }}><strong>Advisory Approach:</strong> {result.approach}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button onClick={() => { setResult(null); setCurrentQuestion(0); setAnswers([]); }} className="btn-secondary">
                Retake Quiz
              </button>
              <button 
                onClick={() => {
                  onSelectPersonality && onSelectPersonality(result.personalityId);
                  onClose();
                }} 
                className="btn-primary"
              >
                Apply This Profile <Check size={16} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
