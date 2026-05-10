'use client';
import { useState, useEffect, useRef } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ChatbotPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');
  const bottomRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
    setMessages([{
      role: 'bot',
      text: lang === 'te'
        ? 'నమస్కారం! నేను మీ AI వ్యవసాయ సహాయకుడిని. పంటలు, వ్యాధులు, ప్రభుత్వ పథకాలు లేదా పురుగు మందుల గురించి నన్ను అడగండి! 🌾'
        : 'Hello! I am your AI Agriculture Assistant. Ask me anything about crops, diseases, government schemes, or pesticide usage! 🌾'
    }]);
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const t = (en, te) => lang === 'te' ? te : en;

  const QUICK_PROMPTS = lang === 'te' ? [
    'PM కిసాన్ కు ఎలా దరఖాస్తు చేయాలి?',
    'వరి పంటకు పురుగు మందు?',
    'ఈ సీజన్‌లో ఏ పంట వేయాలి?',
    'KCC రుణం ఎలా తీసుకోవాలి?',
  ] : [
    'How to apply for PM Kisan?',
    'Best pesticide for rice blast?',
    'What crop to grow this season?',
    'How to get KCC loan?',
  ];

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);

    try {
      const res = await fetch(`${API}/api/chat/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, language: lang === 'te' ? 'Telugu' : 'English' })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.reply || t('Sorry, something went wrong.', 'క్షమించండి, ఏదో తప్పు జరిగింది.') }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: t('Error: Could not reach the AI server. Make sure the backend is running.', 'లోపం: AI సర్వర్ అందుబాటులో లేదు.') }]);
    }
    setLoading(false);
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 4rem)' }}>
      <div style={{ marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.25rem' }}>
          🤖 {t('AI Agriculture Assistant', 'AI వ్యవసాయ సహాయకుడు')}
        </h1>
        <p style={{ color: '#86efac', opacity: 0.7, fontSize: '0.875rem' }}>
          {t('Ask anything in English or Telugu - crops, schemes, pesticides & more.', 'ఆంగ్లంలో లేదా తెలుగులో ఏదైనా అడగండి.')}
        </p>
      </div>

      {/* Quick prompts */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {QUICK_PROMPTS.map((q, i) => (
          <button key={i} onClick={() => sendMessage(q)}
            style={{ padding: '0.35rem 0.875rem', borderRadius: '9999px', border: '1px solid rgba(34,197,94,0.25)', background: 'rgba(34,197,94,0.06)', color: '#86efac', fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.15)'; e.currentTarget.style.color = '#22c55e'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.06)'; e.currentTarget.style.color = '#86efac'; }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="glass-card" style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            {m.role === 'bot' && <span style={{ fontSize: '1.25rem', marginRight: '0.5rem', alignSelf: 'flex-end' }}>🤖</span>}
            <div className={m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}
              style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: '0.9rem' }}>
              {m.text}
            </div>
            {m.role === 'user' && <span style={{ fontSize: '1.25rem', marginLeft: '0.5rem', alignSelf: 'flex-end' }}>👨‍🌾</span>}
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.25rem' }}>🤖</span>
            <div className="chat-bubble-bot" style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', opacity: 0.7, animation: `bounce 1.2s infinite ${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <input
          id="chat-input"
          className="input-field"
          placeholder={t('Ask about crops, schemes, pesticides in any language...', 'పంటలు, పథకాలు, పురుగు మందుల గురించి అడగండి...')}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          disabled={loading}
        />
        <button id="chat-send-btn" className="btn-primary" onClick={() => sendMessage()} disabled={loading || !input.trim()} style={{ whiteSpace: 'nowrap', paddingLeft: '1.25rem', paddingRight: '1.25rem' }}>
          {loading ? '⏳' : `➤ ${t('Send', 'పంపండి')}`}
        </button>
      </div>
      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }`}</style>
    </div>
  );
}
