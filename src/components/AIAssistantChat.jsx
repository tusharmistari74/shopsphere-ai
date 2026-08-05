import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertTriangle, ArrowRight, RefreshCw, HelpCircle, CheckCircle, Lightbulb, Target } from 'lucide-react';
import { generateStructuredAssistantReply } from '../services/recommendationEngine';
import ProductCard from './ProductCard';
import ComparisonTable from './ComparisonTable';

export default function AIAssistantChat({ onSelectDetails, activePersona }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! 👋 I'm **ShopSphere AI**, your advanced AI Shopping Consultant. Tell me your purchasing goal, budget, and key usage requirements—I'll provide unbiased product recommendations, spec matrices, buying advice, and alternative options!",
      quickQuestions: [
        "Best laptop for software engineering under $1200?",
        "Noise-cancelling headphones for frequent travel under $400?",
        "Top smartphone for mobile video creation under $1300?",
        "Best 4K gaming console under $500?"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend = null) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    // Append user message
    const userMsg = {
      id: Date.now() + '-user',
      sender: 'user',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const responseData = generateStructuredAssistantReply(query, 'all', activePersona);
      
      const assistantMsg = {
        id: Date.now() + '-ai',
        sender: 'assistant',
        data: responseData
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '24px', minHeight: '650px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '14px', display: 'flex', boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)' }}>
            <Bot size={22} color="#ffffff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>ShopSphere AI Consultant</h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Active Profile: <strong style={{ color: 'var(--primary)' }}>{activePersona.toUpperCase()}</strong>
            </p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="btn-secondary"
          style={{ fontSize: '0.8rem', padding: '6px 12px' }}
        >
          <RefreshCw size={14} /> Clear Chat
        </button>
      </div>

      {/* Message Feed */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', paddingRight: '8px', marginBottom: '20px' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', gap: '14px', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            
            {msg.sender === 'assistant' && (
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, hsl(248, 90%, 66%), hsl(280, 90%, 60%))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 12px rgba(99, 102, 241, 0.4)' }}>
                <Sparkles size={18} color="#ffffff" />
              </div>
            )}

            <div style={{ maxWidth: msg.sender === 'user' ? '75%' : '92%' }}>
              
              {/* Text Message Bubble */}
              {msg.text && (
                <div style={{
                  background: msg.sender === 'user' ? 'var(--primary)' : 'rgba(255, 255, 255, 0.05)',
                  color: msg.sender === 'user' ? '#ffffff' : 'var(--text-main)',
                  padding: '14px 18px',
                  borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  fontSize: '0.92rem',
                  lineHeight: '1.5'
                }}>
                  {msg.text}
                </div>
              )}

              {/* Quick Sample Questions */}
              {msg.quickQuestions && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '14px' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase' }}>
                    Suggested queries to consult:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {msg.quickQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(q)}
                        className="btn-secondary"
                        style={{ fontSize: '0.82rem', padding: '6px 14px', borderRadius: '20px', background: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.25)', color: '#a5b4fc' }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Structured Recommendation Output matching 11-section format */}
              {msg.data && msg.data.type === 'recommendation' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
                  
                  {/* SECTION 1: Understanding Your Needs */}
                  <div style={{ background: 'rgba(99, 102, 241, 0.08)', padding: '14px 18px', borderRadius: '14px', borderLeft: '4px solid var(--primary)', fontSize: '0.88rem' }}>
                    <strong style={{ color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <Target size={16} /> # Understanding Your Needs
                    </strong>
                    <div style={{ color: 'var(--text-main)' }}>{msg.data.understandingNeeds}</div>
                  </div>

                  {/* SECTION 2: Questions (if required) */}
                  {msg.data.questionsRequired && (
                    <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '14px 18px', borderRadius: '14px', fontSize: '0.85rem' }}>
                      <strong style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                        <HelpCircle size={16} /> # Follow-Up Clarifications (To refine result):
                      </strong>
                      <ul style={{ paddingLeft: '18px', margin: 0, color: 'var(--text-main)' }}>
                        {msg.data.questionsRequired.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* SECTION 3: Recommended Products */}
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '12px', color: '#34d399' }}>
                      🏆 # Recommended Products
                    </h3>
                    <ProductCard product={msg.data.primaryProduct} onSelectDetails={onSelectDetails} isHighlighted={true} />
                  </div>

                  {/* Secondary Product Option */}
                  {msg.data.secondaryProduct && (
                    <div>
                      <h4 style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase' }}>
                        # Best Value Alternative
                      </h4>
                      <ProductCard product={msg.data.secondaryProduct} onSelectDetails={onSelectDetails} />
                    </div>
                  )}

                  {/* SECTION 4 & 5: Product & Feature Comparison Table */}
                  {msg.data.allMatches && msg.data.allMatches.length > 1 && (
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '12px', color: 'var(--primary)' }}>
                        📊 # Product & Feature Comparison
                      </h3>
                      <ComparisonTable products={msg.data.allMatches} onSelectProduct={onSelectDetails} />
                    </div>
                  )}

                  {/* SECTION 7: Buying Tips */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '16px 20px', borderRadius: '16px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fbbf24', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Lightbulb size={16} /> # Buying Tips & Pitfalls to Avoid
                    </h4>
                    <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.86rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {msg.data.buyingTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  {/* SECTION 9: Final Recommendation */}
                  <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(99, 102, 241, 0.12))', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '16px 20px', borderRadius: '16px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>
                      🌟 # Final Recommendation
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', margin: 0, lineHeight: 1.5 }}>
                      {msg.data.finalRecommendation}
                    </p>
                  </div>

                  {/* SECTION 10 & 11: Conclusion */}
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '0 4px' }}>
                    {msg.data.conclusion}
                  </div>

                </div>
              )}

              {/* Budget Warning */}
              {msg.data && msg.data.type === 'budget_warning' && (
                <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '20px', borderRadius: '16px', marginTop: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#f87171', fontWeight: 700, fontSize: '1rem', marginBottom: '8px' }}>
                    <AlertTriangle size={20} /> Budget Constraint Notice
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '16px' }}>
                    {msg.data.message}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                    {msg.data.suggestedAlternatives.map(alt => (
                      <ProductCard key={alt.id} product={alt} onSelectDetails={onSelectDetails} />
                    ))}
                  </div>
                </div>
              )}

            </div>

            {msg.sender === 'user' && (
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <User size={18} color="var(--text-main)" />
              </div>
            )}

          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={16} color="#ffffff" />
            </div>
            <span>ShopSphere AI is evaluating specifications & calculating lifespan score...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Bar */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        style={{
          display: 'flex',
          gap: '12px',
          background: 'rgba(0,0,0,0.3)',
          padding: '8px 12px 8px 18px',
          borderRadius: '16px',
          border: '1px solid var(--border-color)'
        }}
      >
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Consult ShopSphere AI (e.g., 'I need a laptop for CS engineering under $1200')..."
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-main)',
            fontSize: '0.95rem'
          }}
        />
        <button type="submit" className="btn-primary" style={{ padding: '10px 18px', borderRadius: '12px' }}>
          <span>Consult AI</span>
          <Send size={16} />
        </button>
      </form>

    </div>
  );
}
