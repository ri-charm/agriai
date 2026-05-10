'use client';
import { useState, useEffect } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const CROPS = ['Rice', 'Wheat', 'Cotton', 'Maize', 'Tomato', 'Groundnut', 'Soybean', 'Onion', 'Turmeric', 'Chilli'];
const SEASONS = ['Kharif', 'Rabi', 'Zaid'];
const SOILS = ['Red Soil', 'Black Soil', 'Alluvial Soil', 'Sandy Soil', 'Loamy Soil'];

export default function SeedPage() {
  const [form, setForm] = useState({ crop_name: 'Rice', season: 'Kharif', soil_type: 'Red Soil' });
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
      const res = await fetch(`${API}/api/ml/recommend-seed`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setResult(await res.json());
    } catch { setResult({ error: true }); }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        🌱 {t('Seed Guide', 'విత్తన మార్గదర్శి')}
      </h1>
      <p style={{ color: '#86efac', opacity: 0.7, marginBottom: '1.5rem' }}>
        {t('Select your crop and season to get the best seed recommendations.', 'ఉత్తమ విత్తన సిఫార్సులు పొందడానికి మీ పంట మరియు సీజన్ ఎంచుకోండి.')}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <form className="glass-card" onSubmit={handleSubmit} style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {[
            { key: 'crop_name', label: t('Crop Name', 'పంట పేరు'), labelTe: 'పంట పేరు', options: CROPS },
            { key: 'season', label: t('Season', 'సీజన్'), options: SEASONS },
            { key: 'soil_type', label: t('Soil Type', 'మట్టి రకం'), options: SOILS },
          ].map(f => (
            <div key={f.key}>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#86efac' }}>{f.label}</label>
              <select className="input-field" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}>
                {f.options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <button id="seed-submit-btn" className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
            {loading ? '⏳...' : `🔍 ${t('Get Seed Recommendation', 'విత్తన సిఫార్సు పొందండి')}`}
          </button>
        </form>
        <div>
          {result && !result.error ? (
            <div className="glass-card fade-in" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>🌱</div>
              <div className="badge badge-amber" style={{ marginBottom: '1rem' }}>{t('Recommended', 'సిఫార్సు చేయబడింది')}</div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f59e0b', marginBottom: '0.5rem' }}>{result.recommended_seed}</h2>
              <p style={{ color: '#86efac', fontSize: '0.85rem', opacity: 0.7, marginBottom: '1rem' }}>{result.crop} — {result.season}</p>
              <p style={{ color: '#86efac', fontSize: '0.8rem', borderTop: '1px solid rgba(34,197,94,0.1)', paddingTop: '1rem' }}>ℹ️ {result.note}</p>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌱</div>
              <p style={{ color: '#86efac' }}>{t('Select crop details to get seed recommendations', 'విత్తన సిఫార్సులు పొందడానికి పంట వివరాలు ఎంచుకోండి')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
