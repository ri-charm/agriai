'use client';
import { useState, useEffect } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const CROPS = ['Rice', 'Wheat', 'Cotton', 'Tomato', 'Maize', 'Onion', 'Groundnut'];

export default function PesticidePage() {
  const [form, setForm] = useState({ crop_name: 'Rice', disease_symptoms: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
  }, []);
  const t = (en, te) => lang === 'te' ? te : en;

  const handleSubmit = async (e) => {
    e.preventDefault(); setResult(null); setLoading(true);
    try {
      const res = await fetch(`${API}/api/ml/recommend-pesticide`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setResult(await res.json());
    } catch { setResult({ error: true }); }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        🧪 {t('Pesticide Advisor', 'పురుగు మందు సలహాదారు')}
      </h1>
      <p style={{ color: '#86efac', opacity: 0.7, marginBottom: '1.5rem' }}>
        {t('Describe the disease symptoms to get the right pesticide recommendation.', 'సరైన పురుగు మందు సిఫార్సు పొందడానికి వ్యాధి లక్షణాలు వివరించండి.')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <form className="glass-card" onSubmit={handleSubmit} style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#86efac' }}>{t('Select Crop', 'పంట ఎంచుకోండి')}</label>
            <select className="input-field" value={form.crop_name} onChange={e => setForm(p => ({ ...p, crop_name: e.target.value }))}>
              {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#86efac' }}>{t('Describe Disease / Symptoms', 'వ్యాధి / లక్షణాలు వివరించండి')}</label>
            <textarea
              className="input-field"
              placeholder={t("e.g. yellowing of leaves, brown spots, leaf blight...", "ఉదా: ఆకులు పసుపు పచ్చగా మారడం, గోధుమ మచ్చలు, లీఫ్ బ్లైట్...")}
              value={form.disease_symptoms}
              onChange={e => setForm(p => ({ ...p, disease_symptoms: e.target.value }))}
              rows={4}
              style={{ resize: 'vertical' }}
              required
            />
          </div>
          <button id="pesticide-submit-btn" className="btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? '⏳...' : `🔍 ${t('Get Pesticide Advice', 'పురుగు మందు సిఫార్సు పొందండి')}`}
          </button>
        </form>

        <div>
          {result && !result.error ? (
            <div className="glass-card fade-in" style={{ padding: '1.75rem' }}>
              <div style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem' }}>🧪</div>
              {result.recommended_pesticide ? (
                <>
                  <div className="badge badge-amber" style={{ marginBottom: '1rem' }}>{t('Recommended', 'సిఫార్సు')}</div>
                  <h3 style={{ color: '#f59e0b', fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>{result.matched_disease}</h3>
                  <h2 style={{ color: '#f0fdf4', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>{result.recommended_pesticide}</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(34,197,94,0.08)', borderRadius: '0.75rem', border: '1px solid rgba(34,197,94,0.15)' }}>
                      <div style={{ fontSize: '0.75rem', color: '#86efac', fontWeight: 600, marginBottom: '0.25rem' }}>📋 {t('Usage Instructions', 'వినియోగ సూచనలు')}</div>
                      <div style={{ color: '#f0fdf4', fontSize: '0.875rem' }}>{result.usage_instructions}</div>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(245,158,11,0.08)', borderRadius: '0.75rem', border: '1px solid rgba(245,158,11,0.15)' }}>
                      <div style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 600, marginBottom: '0.25rem' }}>⚖️ {t('Quantity per Acre', 'ఎకరాకు పరిమాణం')}</div>
                      <div style={{ color: '#f0fdf4', fontSize: '0.875rem', fontWeight: 700 }}>{result.quantity_per_acre}</div>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ textAlign: 'center', color: '#86efac', opacity: 0.7 }}>
                  <p style={{ marginBottom: '0.5rem' }}>⚠️ {result.note}</p>
                  <p style={{ fontSize: '0.8rem' }}>{t('Try the AI Chatbot for custom advice →', 'కస్టమ్ సలహా కోసం AI చాట్‌బాట్ ప్రయత్నించండి →')}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧪</div>
              <p style={{ color: '#86efac' }}>{t('Select crop and describe symptoms to get advice', 'సలహా పొందడానికి పంట ఎంచుకుని లక్షణాలు వివరించండి')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
