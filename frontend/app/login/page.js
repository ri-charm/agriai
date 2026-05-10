'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const TRANSLATIONS = {
  en: {
    welcome: "Welcome to AgriAI",
    subtitle: "Smart Farming Starts Here",
    tagline: "AI-powered crop, weather & market intelligence for Indian farmers",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter 10-digit mobile number",
    sendOtp: "Send OTP",
    enterOtp: "Enter OTP",
    otpPlaceholder: "6-digit OTP",
    verifyLogin: "Verify & Login",
    language: "Language",
    features: ["🌾 Crop Recommendations", "🌦️ Weather Alerts", "📊 Live Market Prices", "🤖 AI Assistant"],
    sending: "Sending...",
    verifying: "Verifying...",
    demoHint: "Demo: Enter any phone number, OTP: 123456",
  },
  te: {
    welcome: "AgriAI కి స్వాగతం",
    subtitle: "స్మార్ట్ వ్యవసాయం ఇక్కడ మొదలవుతుంది",
    tagline: "భారత రైతులకు AI-ఆధారిత పంట, వాతావరణ & మార్కెట్ సమాచారం",
    phoneLabel: "ఫోన్ నంబర్",
    phonePlaceholder: "10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి",
    sendOtp: "OTP పంపండి",
    enterOtp: "OTP నమోదు చేయండి",
    otpPlaceholder: "6-అంకెల OTP",
    verifyLogin: "ధృవీకరించి లాగిన్ అవ్వండి",
    language: "భాష",
    features: ["🌾 పంట సిఫార్సులు", "🌦️ వాతావరణ హెచ్చరికలు", "📊 పంట ధరలు", "🤖 AI సహాయకుడు"],
    sending: "పంపుతోంది...",
    verifying: "ధృవీకరిస్తోంది...",
    demoHint: "డెమో: ఏదైనా ఫోన్ నంబర్ నమోదు చేయండి, OTP: 123456",
  }
};

export default function LoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState('en');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const t = TRANSLATIONS[lang];

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    if (phone.length !== 10 || isNaN(phone)) {
      setError(lang === 'en' ? 'Enter a valid 10-digit phone number.' : 'చెల్లుబాటు అయ్యే 10 అంకెల నంబర్ నమోదు చేయండి.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000)); // Simulate API call
    setLoading(false);
    setStep('otp');
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    if (otp !== '123456') {
      setError(lang === 'en' ? 'Invalid OTP. (Demo: use 123456)' : 'తప్పు OTP. (డెమో: 123456 ఉపయోగించండి)');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    localStorage.setItem('agriai_farmer', JSON.stringify({ phone: `+91${phone}`, lang }));
    setLoading(false);
    router.push('/dashboard');
  };

  return (
    <div className="gradient-bg min-h-screen flex items-center justify-center p-4" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/* Left Panel - Branding */}
        <div className="hidden lg:flex flex-col gap-6 fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26
            }}>🌱</div>
            <div>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', lineHeight: 1.1 }}>AgriAI</h1>
              <p style={{ color: '#86efac', fontSize: '0.85rem', fontWeight: 500 }}>Farmer Support Platform</p>
            </div>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f0fdf4', lineHeight: 1.2 }}>
            {t.subtitle}
          </h2>
          <p style={{ color: '#86efac', fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.9 }}>
            {t.tagline}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            {t.features.map((f, i) => (
              <div key={i} className="glass-card" style={{ padding: '0.875rem 1.25rem', fontSize: '0.95rem', fontWeight: 500, color: '#d1fae5' }}>
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Login Card */}
        <div className="glass-card fade-in" style={{ padding: '2.5rem', width: '100%' }}>
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-6">
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #22c55e, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🌱</div>
            <span style={{ fontWeight: 800, fontSize: '1.4rem', color: '#f0fdf4' }}>AgriAI</span>
          </div>

          {/* Language Toggle */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', borderRadius: '0.625rem', padding: '0.25rem', gap: '0.25rem' }}>
              {['en', 'te'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    padding: '0.35rem 0.9rem',
                    borderRadius: '0.4rem',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    transition: 'all 0.2s',
                    background: lang === l ? '#22c55e' : 'transparent',
                    color: lang === l ? '#fff' : '#86efac',
                  }}
                >
                  {l === 'en' ? '🇬🇧 English' : '🇮🇳 తెలుగు'}
                </button>
              ))}
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '0.5rem' }}>
            {t.welcome}
          </h2>
          <p style={{ color: '#86efac', marginBottom: '2rem', fontSize: '0.9rem', opacity: 0.8 }}>
            {lang === 'en' ? 'Login as a Farmer 👨‍🌾' : 'రైతుగా లాగిన్ అవ్వండి 👨‍🌾'}
          </p>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: '#86efac' }}>
                  {t.phoneLabel}
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <div style={{ padding: '0.875rem 0.875rem', background: 'rgba(10,15,13,0.8)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '0.75rem', color: '#86efac', fontWeight: 600, whiteSpace: 'nowrap', fontSize: '0.95rem' }}>
                    🇮🇳 +91
                  </div>
                  <input
                    id="phone-input"
                    className="input-field"
                    type="tel"
                    maxLength={10}
                    placeholder={t.phonePlaceholder}
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>
              </div>
              {error && <p style={{ color: '#f87171', fontSize: '0.85rem', background: 'rgba(248,113,113,0.1)', padding: '0.5rem 0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(248,113,113,0.2)' }}>{error}</p>}
              <button id="send-otp-btn" className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '0.25rem' }}>
                {loading ? t.sending : t.sendOtp}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(34,197,94,0.08)', borderRadius: '0.75rem', border: '1px solid rgba(34,197,94,0.2)', fontSize: '0.875rem', color: '#86efac' }}>
                OTP sent to <strong style={{ color: '#22c55e' }}>+91 {phone}</strong>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: '#86efac' }}>{t.enterOtp}</label>
                <input
                  id="otp-input"
                  className="input-field"
                  type="text"
                  maxLength={6}
                  placeholder={t.otpPlaceholder}
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                  style={{ letterSpacing: '0.5rem', fontSize: '1.5rem', textAlign: 'center' }}
                  required
                />
              </div>
              {error && <p style={{ color: '#f87171', fontSize: '0.85rem', background: 'rgba(248,113,113,0.1)', padding: '0.5rem 0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(248,113,113,0.2)' }}>{error}</p>}
              <button id="verify-otp-btn" className="btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? t.verifying : t.verifyLogin}
              </button>
              <button type="button" onClick={() => { setStep('phone'); setOtp(''); setError(''); }} className="btn-secondary" style={{ width: '100%' }}>
                {lang === 'en' ? '← Change Number' : '← నంబర్ మార్చండి'}
              </button>
            </form>
          )}

          <p style={{ marginTop: '1.5rem', fontSize: '0.78rem', color: '#86efac', opacity: 0.5, textAlign: 'center', borderTop: '1px solid rgba(34,197,94,0.1)', paddingTop: '1rem' }}>
            {t.demoHint}
          </p>
        </div>
      </div>
    </div>
  );
}
