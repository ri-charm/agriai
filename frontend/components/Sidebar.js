'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const navItems = [
  { id: 'dashboard', icon: '🏠', label: 'Dashboard', labelTe: 'డాష్‌బోర్డ్', href: '/dashboard' },
  { id: 'weather', icon: '🌦️', label: 'Weather', labelTe: 'వాతావరణం', href: '/dashboard/weather' },
  { id: 'crop', icon: '🌾', label: 'Crop Advisor', labelTe: 'పంట సలహా', href: '/dashboard/crop' },
  { id: 'seed', icon: '🌱', label: 'Seed Guide', labelTe: 'విత్తన మార్గదర్శి', href: '/dashboard/seed' },
  { id: 'pesticide', icon: '🧪', label: 'Pesticides', labelTe: 'పురుగు మందులు', href: '/dashboard/pesticide' },
  { id: 'market', icon: '📊', label: 'Market Prices', labelTe: 'మార్కెట్ ధరలు', href: '/dashboard/market' },
  { id: 'schemes', icon: '🏛️', label: 'Govt Schemes', labelTe: 'ప్రభుత్వ పథకాలు', href: '/dashboard/schemes' },
  { id: 'chatbot', icon: '🤖', label: 'AI Assistant', labelTe: 'AI సహాయకుడు', href: '/dashboard/chatbot' },
  { id: 'profile', icon: '👤', label: 'Profile', labelTe: 'ప్రొఫైల్', href: '/dashboard/profile' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [lang, setLang] = useState('en');
  const [farmer, setFarmer] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) {
      const data = JSON.parse(stored);
      setFarmer(data);
      setLang(data.lang || 'en');
    }
  }, []);

  const t = (en, te) => lang === 'te' ? te : en;

  const handleLogout = () => {
    localStorage.removeItem('agriai_farmer');
    router.push('/login');
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '0 0.5rem' }}>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg, #22c55e, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🌱</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#f0fdf4', fontFamily: 'Poppins, sans-serif' }}>{t('AgriAI', 'అగ్రి AI')}</div>
          <div style={{ fontSize: '0.7rem', color: '#86efac', opacity: 0.7, fontWeight: 500 }}>{t('Farmer Portal', 'రైతు పోర్టల్')}</div>
        </div>
      </div>

      {/* Farmer info */}
      {farmer && (
        <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '0.875rem', padding: '0.75rem 1rem', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#86efac', opacity: 0.6, marginBottom: '0.25rem' }}>{lang === 'en' ? 'Logged in as' : 'లాగిన్ అయ్యారు'}</div>
          <div style={{ fontSize: '0.875rem', color: '#f0fdf4', fontWeight: 600 }}>👨‍🌾 {farmer.phone}</div>
        </div>
      )}

      {/* Nav Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
        {navItems.map(item => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => router.push(item.href)}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
              <span>{lang === 'te' ? item.labelTe : item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Language Toggle & Logout */}
      <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', borderRadius: '0.625rem', padding: '0.2rem', gap: '0.2rem' }}>
          {['en', 'te'].map(l => (
            <button key={l} onClick={() => {
              setLang(l);
              const stored = localStorage.getItem('agriai_farmer');
              if (stored) { 
                const d = JSON.parse(stored); d.lang = l; 
                localStorage.setItem('agriai_farmer', JSON.stringify(d)); 
                window.location.reload();
              }
            }} style={{ flex: 1, padding: '0.35rem', borderRadius: '0.4rem', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.78rem', background: lang === l ? '#22c55e' : 'transparent', color: lang === l ? '#fff' : '#86efac', transition: 'all 0.2s' }}>
              {l === 'en' ? 'EN' : 'తె'}
            </button>
          ))}
        </div>
        <button onClick={handleLogout} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.75rem', border: '1px solid rgba(248,113,113,0.2)', background: 'rgba(248,113,113,0.05)', color: '#f87171', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}>
          🚪 {lang === 'en' ? 'Logout' : 'లాగ్ అవుట్'}
        </button>
      </div>
    </aside>
  );
}
