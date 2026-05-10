'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState({
    name: 'Farmer John',
    phone: '+91 98765 43210',
    email: 'farmer.john@example.com',
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) {
      const data = JSON.parse(stored);
      setLang(data.lang || 'en');
      // If we have actual user data in stored object, use it
      setUser(prev => ({
        ...prev,
        phone: data.phone || prev.phone,
        name: data.name || prev.name || 'Farmer',
        email: data.email || prev.email || 'not set',
      }));
    }
  }, []);

  const t = (en, te) => lang === 'te' ? te : en;

  const handleSave = () => {
    setIsEditing(false);
    // Persist to localStorage
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) {
      const data = JSON.parse(stored);
      const updated = { ...data, ...user };
      localStorage.setItem('agriai_farmer', JSON.stringify(updated));
    }
    alert(t('Profile updated successfully!', 'ప్రొఫైల్ విజయవంతంగా నవీకరించబడింది!'));
  };

  const handleLogout = () => {
    localStorage.removeItem('agriai_farmer');
    router.push('/login');
  };

  const handleLanguageChange = (newLang) => {
    setLang(newLang);
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) {
      const data = JSON.parse(stored);
      data.lang = newLang;
      localStorage.setItem('agriai_farmer', JSON.stringify(data));
      window.location.reload(); // Reload to refresh all translations
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
          👤 {t('Your Profile', 'మీ ప్రొఫైల్')}
        </h1>
        <p style={{ color: '#86efac', opacity: 0.7 }}>
          {t('Manage your personal information and preferences.', 'మీ వ్యక్తిగత సమాచారం మరియు ప్రాధాన్యతలను నిర్వహించండి.')}
        </p>
      </div>

      <div className="glass-card" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
        {/* Profile Header Decoration */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, #22c55e, #10b981)' }}></div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* User Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Name */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#86efac', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t('Full Name', 'పూర్తి పేరు')}
              </label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={user.name} 
                  onChange={(e) => setUser({...user, name: e.target.value})}
                  className="glass-input"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.75rem' }}
                />
              ) : (
                <div style={{ fontSize: '1.25rem', color: '#f0fdf4', fontWeight: 600 }}>{user.name}</div>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#86efac', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t('Mobile Number', 'మొబైల్ సంఖ్య')}
              </label>
              <div style={{ fontSize: '1.25rem', color: '#f0fdf4', fontWeight: 600, opacity: 0.8 }}>{user.phone}</div>
              <p style={{ fontSize: '0.7rem', color: '#86efac', marginTop: '0.25rem', opacity: 0.6 }}>{t('Verified via Firebase', 'ఫైర్-బేస్ ద్వారా ధృవీకరించబడింది')}</p>
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#86efac', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t('Email Address', 'ఇమెయిల్ అడ్రస్')}
              </label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={user.email} 
                  onChange={(e) => setUser({...user, email: e.target.value})}
                  className="glass-input"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.75rem' }}
                />
              ) : (
                <div style={{ fontSize: '1.25rem', color: '#f0fdf4', fontWeight: 600 }}>{user.email}</div>
              )}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 0' }} />

          {/* Preferences */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '1.25rem' }}>
              ⚙️ {t('Preferences', 'ప్రాధాన్యతలు')}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '1rem' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#f0fdf4' }}>{t('Interface Language', 'ఇంటర్ఫేస్ భాష')}</div>
                <div style={{ fontSize: '0.85rem', color: '#86efac', opacity: 0.7 }}>{t('Currently set to English', 'ప్రస్తుతం ఇంగ్లీష్‌లో ఉంది')}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '0.75rem' }}>
                <button 
                  onClick={() => handleLanguageChange('en')}
                  style={{ 
                    padding: '0.5rem 1rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer',
                    background: lang === 'en' ? '#22c55e' : 'transparent',
                    color: lang === 'en' ? '#fff' : '#86efac',
                    fontWeight: 700, transition: '0.3s'
                  }}
                >EN</button>
                <button 
                  onClick={() => handleLanguageChange('te')}
                  style={{ 
                    padding: '0.5rem 1rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer',
                    background: lang === 'te' ? '#22c55e' : 'transparent',
                    color: lang === 'te' ? '#fff' : '#86efac',
                    fontWeight: 700, transition: '0.3s'
                  }}
                >తెలుగు</button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {isEditing ? (
              <>
                <button onClick={handleSave} className="btn-primary" style={{ flex: 1 }}>
                  💾 {t('Save Changes', 'మార్పులను సేవ్ చేయండి')}
                </button>
                <button onClick={() => setIsEditing(false)} className="btn-secondary" style={{ flex: 1, background: 'rgba(255,255,255,0.05)' }}>
                  {t('Cancel', 'రద్దు')}
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="btn-primary" style={{ flex: 1 }}>
                ✏️ {t('Edit Profile', 'ప్రొఫైల్‌ని ఎడిట్ చేయండి')}
              </button>
            )}
          </div>

          <button onClick={handleLogout} style={{ width: '100%', marginTop: '1rem', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(248,113,113,0.3)', background: 'rgba(248,113,113,0.05)', color: '#f87171', fontWeight: 800, cursor: 'pointer', transition: '0.3s' }}>
            🚪 {t('Sign Out of AgriAI', 'AgriAI నుండి నిష్క్రమించండి')}
          </button>
        </div>
      </div>
    </div>
  );
}
