import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertTriangle, ArrowRight, RefreshCw, HelpCircle, CheckCircle, Lightbulb, Target, UserCheck, Gamepad2, Code, Video, Leaf } from 'lucide-react';
import { generateStructuredAssistantReply } from '../services/recommendationEngine';
import ProductCard from './ProductCard';
import ComparisonTable from './ComparisonTable';

export default function AIAssistantChat({ onSelectDetails, activePersona, activeMode, currency, onOpenTools }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! 👋 I'm **ShopSphere AI**, your personal AI Shopping Consultant built to provide zero-bias purchasing guidance. Tell me what product you're looking for, your budget, or specific requirements—I will analyze your shopping personality, simulate mode performance, and present top recommendations!",
      quickQuestions: [
        "Best laptop for CS student & AI dev under ₹1,00,000 / $1200?",
        "Noise-cancelling headphones for frequent flight travel under ₹30,000 / $400?",
        "Top smartphone for mobile video creation & 4K 60fps?",
        "Best 4K 120Hz gaming console under ₹55,000 / $500?"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const currSymbol = currency === 'inr' ? '₹' : '$';

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend = null) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now() + '-user',
      sender: 'user',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const responseData = generateStructuredAssistantReply(query, 'all', activeMode !== 'standard' ? activeMode : activePersona, currency);
      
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
      
      {/* Chat Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '14px', display: 'flex', boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)' }}>
            <Bot size={22} color="#ffffff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>ShopSphere AI Ecosystem</h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Active Mode: <strong style={{ color: 'var(--primary)' }}>{activeMode.toUpperCase()}</strong> • Currency: <strong>{currency.toUpperCase()} ({currSymbol})</strong>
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

      {/* Messages Stream */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', paddingRight: '8px', marginBottom: '20px' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', gap: '14px', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            
            {msg.sender === 'assistant' && (
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, hsl(248, 90%, 66%), hsl(280, 90%, 60%))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 12px rgba(99, 102, 241, 0.4)' }}>
                <Sparkles size={18} color="#ffffff" />
              </div>
            )}

            <div style={{ maxWidth: msg.sender === 'user' ? '75%' : '92%' }}>
              
              {/* Text Bubble */}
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

              {/* Sample Prompts */}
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

              {/* Master Response Data */}
              {msg.data && msg.data.type === 'recommendation' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
                  
                  {/* SHOPPING PERSONALITY ANALYSIS BOX */}
                  {msg.data.personality && (
                    <div style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.12), rgba(99, 102, 241, 0.12))', border: '1px solid rgba(236, 72, 153, 0.3)', padding: '16px 20px', borderRadius: '16px', fontSize: '0.86rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <strong style={{ color: '#ec4899', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          <UserCheck size={16} /> 🎭 SHOPPING PERSONALITY ANALYSIS
                        </strong>
                        <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>Confidence: {msg.data.personality.confidence}%</span>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-main)', marginBottom: '4px' }}>
                        Primary Type: <span className="gradient-text">{msg.data.personality.primaryType}</span> (Secondary: {msg.data.personality.secondaryType})
                      </div>
                      <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>
                        <strong>Style:</strong> {msg.data.personality.style}
                      </div>
                      <div style={{ color: '#34d399' }}>
                        <strong>Advisory Approach:</strong> {msg.data.personality.approach}
                      </div>
                    </div>
                  )}

                  {/* SPECIALIZED MODE SIMULATION BLOCK */}
                  {msg.data.modeAnalysis && (
                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '16px 20px', borderRadius: '16px', fontSize: '0.86rem' }}>
                      <h4 style={{ color: '#34d399', fontSize: '0.9rem', margin: '0 0 8px 0', textTransform: 'uppercase' }}>
                        ⚡ {msg.data.mode.toUpperCase()} PERFORMANCE BENCHMARKS
                      </h4>
                      {msg.data.mode === 'gamer' && msg.data.modeAnalysis.gameFps && (
                        <div>
                          <div>🎮 Valorant FPS: <strong>{msg.data.modeAnalysis.gameFps.valorant} FPS</strong></div>
                          <div>🏎️ GTA V FPS: <strong>{msg.data.modeAnalysis.gameFps.gtaV} FPS</strong></div>
                          <div>🤖 Cyberpunk 2077: <strong>{msg.data.modeAnalysis.gameFps.cyberpunk} FPS</strong></div>
                        </div>
                      )}
                      {msg.data.mode === 'developer' && (
                        <div>
                          <div>⚡ IDE Startup: <strong>{msg.data.modeAnalysis.ideStartupSec}s</strong></div>
                          <div>🔨 Full Code Build: <strong>{msg.data.modeAnalysis.fullBuildMin} mins</strong></div>
                          <div>🐳 Containers & Multitasking: <strong>{msg.data.modeAnalysis.dockerTabs}</strong></div>
                        </div>
                      )}
                      {msg.data.mode === 'creator' && (
                        <div>
                          <div>🎥 4K Render Time: <strong>{msg.data.modeAnalysis.render4kTime}</strong></div>
                          <div>🎨 Color Accuracy Delta E: <strong>{msg.data.modeAnalysis.deltaE}</strong></div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 🏆 TOP RECOMMENDATION */}
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '12px', color: '#34d399' }}>
                      🏆 🏆 TOP RECOMMENDATION
                    </h3>
                    <ProductCard product={msg.data.primaryProduct} onSelectDetails={onSelectDetails} isHighlighted={true} />
                  </div>

                  {/* Secondary Product Option */}
                  {msg.data.secondaryProduct && (
                    <div>
                      <h4 style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase' }}>
                        🔥 Best Value Alternative Option
                      </h4>
                      <ProductCard product={msg.data.secondaryProduct} onSelectDetails={onSelectDetails} />
                    </div>
                  )}

                  {/* 📊 COMPARISON TABLE */}
                  {msg.data.allMatches && msg.data.allMatches.length > 1 && (
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '12px', color: 'var(--primary)' }}>
                        📊 📊 COMPARISON MATRIX
                      </h3>
                      <ComparisonTable products={msg.data.allMatches} onSelectProduct={onSelectDetails} />
                    </div>
                  )}

                  {/* 💡 BUYING TIPS */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '16px 20px', borderRadius: '16px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fbbf24', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Lightbulb size={16} /> 💡 Buying Advice & Discount Timing
                    </h4>
                    <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.86rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {msg.data.buyingTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 🌟 FINAL RECOMMENDATION */}
                  <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(99, 102, 241, 0.12))', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '16px 20px', borderRadius: '16px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>
                      🌟 🌟 FINAL RECOMMENDATION VERDICT
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', margin: 0, lineHeight: 1.5 }}>
                      {msg.data.finalRecommendation}
                    </p>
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
            <span>ShopSphere AI is analyzing shopping personality & mode benchmarks...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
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
          placeholder={`Ask ShopSphere AI in ${activeMode.toUpperCase()} mode (e.g. 'I need a laptop for computer engineering under ${currSymbol}${currency === 'inr' ? '60,000' : '800'}')...`}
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
