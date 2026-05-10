'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Skeleton from '@/components/Skeleton';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function DashboardPage() {
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [marketSummary, setMarketSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      setLang(u.lang || 'en');
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [wRes, mRes] = await Promise.all([
        fetch(`${API}/api/weather/current?lat=17.385&lon=78.4867`),
        fetch(`${API}/api/market/prices/latest`)
      ]);
      const w = await wRes.json();
      const m = await mRes.json();
      setWeatherData(w);
      setMarketSummary(m.prices?.slice(0, 3) || []);
    } catch (e) { 
      console.error("Dashboard fetch error:", e); 
    }
    setLoading(false);
  };

  const t = (en, te) => lang === 'te' ? te : en;

  const features = [
    { name: t('Weather Update', 'వాతావరణం'), icon: '🌦️', link: '/dashboard/weather', color: '#3b82f6', desc: t('Live alerts & 5-day forecast', 'లైవ్ అలర్ట్స్ & 5-రోజుల సమాచారం') },
    { name: t('Crop Advisor', 'పంట సిఫార్సు'), icon: '🌾', link: '/dashboard/crop', color: '#22c55e', desc: t('AI-based crop selection', 'AI ఆధారిత పంట ఎంపిక') },
    { name: t('Seed Market', 'విత్తన మార్కెట్'), icon: '🌱', link: '/dashboard/seed', color: '#10b981', desc: t('Top quality seed guides', 'నాణ్యమైన విత్తనాల సమాచారం') },
    { name: t('Pesticide Guide', 'తెగుళ్ళ నివారణ'), icon: '🛡️', link: '/dashboard/pesticide', color: '#06b6d4', desc: t('Smart pest management', 'తెగుళ్ళ యాజమాన్యం') },
    { name: t('Market Prices', 'మార్కెట్ ధరలు'), icon: '📊', link: '/dashboard/market', color: '#f59e0b', desc: t('Live mandi price trends', 'లైవ్ మార్కెట్ ధరలు') },
    { name: t('Govt Schemes', 'ప్రభుత్వ పథకాలు'), icon: '📜', link: '/dashboard/schemes', color: '#6366f1', desc: t('Eligibility & apply links', 'అర్హత & దరఖాస్తు లింకులు') },
    { name: t('AI Assistant', 'AI సహాయకుడు'), icon: '🤖', link: '/dashboard/chatbot', color: '#8b5cf6', desc: t('Voice & chat support', 'వాయిస్ & చాట్ సపోర్ట్') },
    { name: t('My Profile', 'నా ప్రొఫైల్'), icon: '👤', link: '/dashboard/profile', color: '#10b981', desc: t('View & edit your info', 'మీ సమాచారాన్ని చూడండి & మార్చండి') },
  ];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4' }}>
          {t('Welcome back', 'స్వాగతం')}, 👨‍🌾
        </h1>
        <p style={{ color: '#86efac', opacity: 0.7 }}>
          {t("Here's what's happening on your farm today.", "ఈరోజు మీ పొలం పరిస్థితి గురించి ఇక్కడ చూడండి.")}
        </p>
      </div>

      {/* Summary Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {/* Weather Card */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {loading ? <Skeleton style={{ width: '100%', height: '120px' }} /> : (
            <>
              <div style={{ textAlign: 'center', minWidth: '100px' }}>
                <div style={{ fontSize: '3rem' }}>{weatherData?.description?.includes('Rain') ? '🌧️' : '☀️'}</div>
                <div style={{ fontWeight: 800, fontSize: '1.5rem', color: '#22c55e' }}>{weatherData?.temperature}°C</div>
                <div style={{ fontSize: '0.7rem', color: '#86efac' }}>{weatherData?.city}</div>
              </div>
              <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '0.25rem' }}>{t("Today's Outlook", "నేటి వాతావరణం")}</h3>
                <p style={{ fontSize: '0.85rem', color: '#86efac', opacity: 0.8 }}>
                  {t(
                    `Expect ${weatherData?.description || 'clear sky'}. Humidity: ${weatherData?.humidity}%`,
                    `${weatherData?.description || 'క్లియర్ స్కై'} ఉండే అవకాశం ఉంది. తేమ: ${weatherData?.humidity}%`
                  )}
                </p>
                <Link href="/dashboard/weather" style={{ color: '#22c55e', fontSize: '0.8rem', fontWeight: 600, marginTop: '0.5rem', display: 'block' }}>
                  {t('Details →', 'పూర్తి వివరాలు →')}
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Market Snippet */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>📈 {t('Price Watch', 'మార్కెట్ వాచ్')}</span>
            <Link href="/dashboard/market" style={{ fontSize: '0.75rem', color: '#22c55e' }}>{t('View All', 'అన్నీ')}</Link>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {loading ? [1, 2].map(i => <Skeleton key={i} style={{ height: '35px' }} />) : marketSummary.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(34,197,94,0.05)', padding: '0.5rem 0.8rem', borderRadius: '0.5rem' }}>
                <span style={{ fontWeight: 600, color: '#f0fdf4', fontSize: '0.85rem' }}>{m.crop}</span>
                <span style={{ fontWeight: 800, color: '#22c55e', fontSize: '0.9rem' }}>₹{m.price_per_quintal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '1.25rem' }}>
        🚀 {t('Available Services', 'అందుబాటులో ఉన్న సేవలు')}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {features.map((f, i) => (
          <Link key={i} href={f.link} style={{ textDecoration: 'none' }}>
            <div 
              className="glass-card" 
              style={{ 
                padding: '1.5rem', 
                height: '100%', 
                transition: 'all 0.3s ease',
                border: '1px solid rgba(255,255,255,0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = f.color + '44';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.03)';
              }}
            >
              <div style={{ 
                width: '44px', height: '44px', borderRadius: '10px', 
                background: f.color + '15', display: 'flex', alignItems: 'center', 
                justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1.25rem',
                color: f.color
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '0.5rem' }}>{f.name}</h3>
              <p style={{ fontSize: '0.85rem', color: '#86efac', opacity: 0.7, lineHeight: 1.5 }}>{f.desc}</p>
              <div style={{ marginTop: 'auto', paddingTop: '1rem', color: f.color, fontWeight: 600, fontSize: '0.8rem', textAlign: 'right', opacity: 0.8 }}>
                {t('Open →', 'తెరవండి →')}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
