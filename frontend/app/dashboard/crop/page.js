'use client';
import { useState, useEffect } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function CropAdvisorPage() {
  const [form, setForm] = useState({ N: '', P: '', K: '', temperature: '', humidity: '', ph: '', rainfall: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
  }, []);

  const t = (en, te) => lang === 'te' ? te : en;

  const FIELDS = [
    { key: 'N', label: 'Nitrogen (N)', labelTe: 'నత్రజని (N)', placeholder: 'e.g. 90', unit: 'kg/ha' },
    { key: 'P', label: 'Phosphorus (P)', labelTe: 'భాస్వరం (P)', placeholder: 'e.g. 42', unit: 'kg/ha' },
    { key: 'K', label: 'Potassium (K)', labelTe: 'పొటాషియం (K)', placeholder: 'e.g. 43', unit: 'kg/ha' },
    { key: 'temperature', label: 'Temperature', labelTe: 'ఉష్ణోగ్రత', placeholder: 'e.g. 25', unit: '°C' },
    { key: 'humidity', label: 'Humidity', labelTe: 'తేమ', placeholder: 'e.g. 80', unit: '%' },
    { key: 'ph', label: 'Soil pH', labelTe: 'మట్టి pH', placeholder: 'e.g. 6.5', unit: '0-14' },
    { key: 'rainfall', label: 'Rainfall', labelTe: 'వర్షపాతం', placeholder: 'e.g. 200', unit: 'mm' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setResult(null);
    setLoading(true);
    try {
      const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, parseFloat(v)]));
      const res = await fetch(`${API}/api/ml/predict-crop`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error();
      setResult(await res.json());
    } catch { setError(t('Could not get crop prediction. Is the backend running?', 'పంట అంచనా పొందడం విఫలమైంది. బ్యాక్‌ఎండ్ నడుస్తోందా?')); }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        🌾 {t('Crop Advisor', 'పంట సలహాదారు')}
      </h1>
      <p style={{ color: '#86efac', opacity: 0.7, marginBottom: '1.5rem' }}>
        {t('Enter your soil and climate data to get an AI crop recommendation.', 'AI పంట సిఫార్సు పొందడానికి మీ మట్టి మరియు వాతావరణ డేటా నమోదు చేయండి.')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <form className="glass-card" onSubmit={handleSubmit} style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
            {FIELDS.map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: '#86efac' }}>
                  {t(f.label, f.labelTe)} <span style={{ opacity: 0.5, fontSize: '0.7rem' }}>({f.unit})</span>
                </label>
                <input className="input-field" type="number" step="any" placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} required />
              </div>
            ))}
          </div>
          {error && <div style={{ color: '#f87171', fontSize: '0.85rem', background: 'rgba(248,113,113,0.1)', padding: '0.75rem', borderRadius: '0.5rem' }}>{error}</div>}
          <button id="predict-crop-btn" className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
            {loading ? `⏳ ${t('Analyzing...', 'విశ్లేషిస్తోంది...')}` : `🔍 ${t('Predict Best Crop', 'ఉత్తమ పంటను అంచనా వేయండి')}`}
          </button>
        </form>

        <div>
          {result ? (
            <div className="glass-card fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🌾</div>
              <div className="badge badge-green" style={{ marginBottom: '1rem', justifyContent: 'center' }}>
                {t('AI Recommendation', 'AI సిఫార్సు')}
              </div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#22c55e', marginBottom: '0.5rem' }}>
                {result.suggested_crop}
              </h2>
              {result.confidence && (
                <p style={{ color: '#86efac', marginBottom: '1rem' }}>
                  {t('Confidence', 'నమ్మకం')}: <strong style={{ color: '#22c55e' }}>{(result.confidence * 100).toFixed(1)}%</strong>
                </p>
              )}
              {result.note && (
                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '0.75rem', fontSize: '0.8rem', color: '#f59e0b', textAlign: 'left' }}>
                  ℹ️ {t(result.note, result.note)}
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌱</div>
              <p style={{ color: '#86efac' }}>{t('Fill in soil details to get a crop recommendation', 'పంట సిఫార్సు పొందడానికి మట్టి వివరాలు నమోదు చేయండి')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
