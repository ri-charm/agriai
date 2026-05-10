'use client';
import { useState, useEffect } from 'react';

const SCHEMES = [
  {
    name: 'PM Kisan Samman Nidhi', nameTE: 'PM కిసాన్ సమ్మాన్ నిధి', icon: '💰',
    amount: '₹6,000/year', color: '#22c55e',
    description: 'Direct income support of ₹6000 per year to small and marginal farmers in 3 installments.',
    descTE: 'చిన్న మరియు సన్నకారు రైతులకు సంవత్సరానికి ₹6000 నేరుగా 3 వాయిదాలలో ఇవ్వబడుతుంది.',
    eligibility: 'Small and marginal farmers with cultivable land',
    eligTE: 'సాగు భూమి ఉన్న చిన్న మరియు సన్నకారు రైతులు',
    docs: ['Aadhaar Card', 'Bank Account', 'Land Records'],
    docsTE: ['ఆధార్ కార్డ్', 'బ్యాంక్ ఖాతా', 'భూ రికార్డులు'],
    steps: ['Visit pmkisan.gov.in', 'Click New Farmer Registration', 'Enter Aadhaar details', 'Upload documents', 'Submit for verification'],
    stepsTE: ['pmkisan.gov.in సందర్శించండి', 'కొత్త రైతు నమోదు క్లిక్ చేయండి', 'ఆధార్ వివరాలు నమోదు చేయండి', 'పత్రాలు అప్‌లోడ్ చేయండి', 'ధృవీకరణకు సమర్పించండి'],
    link: 'https://pmkisan.gov.in'
  },
  {
    name: 'PM Fasal Bima Yojana', nameTE: 'PM ఫసల్ బీమా యోజన', icon: '🛡️',
    amount: 'Crop Insurance', color: '#3b82f6',
    description: 'Crop insurance scheme providing financial support to farmers suffering crop loss/damage due to natural calamities.',
    descTE: 'ప్రకృతి విపత్తుల కారణంగా పంట నష్టం పొందిన రైతులకు ఆర్థిక సహాయం అందిస్తుంది.',
    eligibility: 'All farmers growing notified crops in notified areas',
    eligTE: 'నోటిఫై చేసిన ప్రాంతాలలో నోటిఫై చేసిన పంటలు పండించే రైతులందరూ',
    docs: ['Aadhaar', 'Land Records', 'Bank Account', 'Sowing Certificate'],
    docsTE: ['ఆధార్', 'భూ రికార్డులు', 'బ్యాంక్ ఖాతా', 'నాటు సర్టిఫికెట్'],
    steps: ['Visit pmfby.gov.in', 'Register or login', 'Fill crop details', 'Pay premium', 'Keep receipt safe'],
    stepsTE: ['pmfby.gov.in సందర్శించండి', 'నమోదు లేదా లాగిన్', 'పంట వివరాలు నమోదు చేయండి', 'ప్రీమియం చెల్లించండి', 'రసీదు భద్రపరచండి'],
    link: 'https://pmfby.gov.in'
  },
  {
    name: 'Kisan Credit Card (KCC)', nameTE: 'కిసాన్ క్రెడిట్ కార్డ్', icon: '💳',
    amount: 'Up to ₹3 Lakh', color: '#f59e0b',
    description: 'Provides short-term credit to farmers for crop cultivation, harvest, and allied activities at subsidized interest rates.',
    descTE: 'రాయితీ వడ్డీ రేట్లతో పంట సాగు మరియు అనుబంధ కార్యకలాపాలకు స్వల్పకాలిక రుణాలు అందిస్తుంది.',
    eligibility: 'All farmers including tenant farmers & oral lessees',
    eligTE: 'కౌలు రైతులతో సహా అందరు రైతులు',
    docs: ['Aadhaar', 'PAN Card', 'Land Documents', 'Passport Photo'],
    docsTE: ['ఆధార్', 'PAN కార్డ్', 'భూమి పత్రాలు', 'పాస్‌పోర్ట్ ఫోటో'],
    steps: ['Visit your nearest bank branch', 'Fill KCC application form', 'Submit documents', 'Bank verification', 'Card issued in 2-3 weeks'],
    stepsTE: ['సమీప బ్యాంక్ శాఖను సందర్శించండి', 'KCC దరఖాస్తు ఫారం పూర్తి చేయండి', 'పత్రాలు సమర్పించండి', 'బ్యాంక్ ధృవీకరణ', 'కార్డ్ 2-3 వారాలలో జారీ అవుతుంది'],
    link: 'https://www.nabard.org'
  },
  {
    name: 'Soil Health Card Scheme', nameTE: 'మట్టి ఆరోగ్య కార్డ్ పథకం', icon: '🌍',
    amount: 'Free Service', color: '#a855f7',
    description: 'Provides information to farmers on nutrient status of their soil along with recommendations on appropriate dosage of nutrients.',
    descTE: 'మట్టిలో పోషక స్థాయిలపై సమాచారం మరియు సూచనలు రైతులకు అందిస్తుంది.',
    eligibility: 'All farmers across India',
    eligTE: 'భారతదేశం అంతటా అందరు రైతులు',
    docs: ['Aadhaar Card', 'Land Details'],
    docsTE: ['ఆధార్ కార్డ్', 'భూమి వివరాలు'],
    steps: ['Visit soilhealth.dac.gov.in', 'Register with Aadhaar', 'Submit soil sample request', 'Sample collected from field', 'Receive detailed report card'],
    stepsTE: ['soilhealth.dac.gov.in సందర్శించండి', 'ఆధార్‌తో నమోదు చేయండి', 'మట్టి నమూనా అభ్యర్థన సమర్పించండి', 'పొలం నుండి నమూనా సేకరణ', 'వివరణాత్మక నివేదిక కార్డ్ స్వీకరించండి'],
    link: 'https://soilhealth.dac.gov.in'
  },
];

export default function SchemesPage() {
  const [selected, setSelected] = useState(null);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
  }, []);
  const t = (en, te) => lang === 'te' ? te : en;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        🏛️ {t('Government Schemes', 'ప్రభుత్వ పథకాలు')}
      </h1>
      <p style={{ color: '#86efac', opacity: 0.7, marginBottom: '1.5rem' }}>
        {t('Learn about agriculture schemes and how to apply.', 'వ్యవసాయ పథకాల గురించి తెలుసుకోండి మరియు ఎలా దరఖాస్తు చేయాలో నేర్చుకోండి.')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1.4fr' : 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: selected ? '1fr' : 'repeat(auto-fill, minmax(260px, 1fr))', gridColumn: selected ? 1 : 'auto' }}>
          {SCHEMES.map((s, i) => (
            <button key={i} className="glass-card" onClick={() => setSelected(selected?.name === s.name ? null : s)}
              style={{ padding: '1.25rem', textAlign: 'left', cursor: 'pointer', border: selected?.name === s.name ? `1px solid ${s.color}` : 'undefined', transition: 'all 0.2s', display: 'block', width: '100%', background: selected?.name === s.name ? `${s.color}10` : undefined }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{s.icon}</span>
                <div>
                  <h3 style={{ fontWeight: 700, color: '#f0fdf4', fontSize: '0.95rem' }}>{t(s.name, s.nameTE)}</h3>
                  <div style={{ color: s.color, fontWeight: 700, fontSize: '0.8rem' }}>{s.amount}</div>
                </div>
              </div>
              <p style={{ color: '#86efac', fontSize: '0.8rem', opacity: 0.7, lineHeight: 1.5 }}>{t(s.description, s.descTE).slice(0, 80)}...</p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="glass-card fade-in" style={{ padding: '1.75rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem' }}>{selected.icon}</span>
                <div>
                  <h2 style={{ color: '#f0fdf4', fontWeight: 800, fontSize: '1.1rem' }}>{t(selected.name, selected.nameTE)}</h2>
                  <div style={{ color: selected.color, fontWeight: 700, fontSize: '0.85rem' }}>{selected.amount}</div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#86efac', cursor: 'pointer', fontSize: '1.25rem' }}>✕</button>
            </div>

            <p style={{ color: '#86efac', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{t(selected.description, selected.descTE)}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(34,197,94,0.07)', borderRadius: '0.75rem', padding: '0.875rem', border: '1px solid rgba(34,197,94,0.15)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22c55e', marginBottom: '0.5rem' }}>✅ {t('Eligibility', 'అర్హత')}</div>
                <p style={{ color: '#f0fdf4', fontSize: '0.85rem' }}>{t(selected.eligibility, selected.eligTE)}</p>
              </div>
              <div style={{ background: 'rgba(59,130,246,0.07)', borderRadius: '0.75rem', padding: '0.875rem', border: '1px solid rgba(59,130,246,0.15)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3b82f6', marginBottom: '0.5rem' }}>📄 {t('Required Documents', 'అవసరమైన పత్రాలు')}</div>
                <ul style={{ color: '#f0fdf4', fontSize: '0.85rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {(lang === 'te' ? selected.docsTE : selected.docs).map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
              <div style={{ background: 'rgba(245,158,11,0.07)', borderRadius: '0.75rem', padding: '0.875rem', border: '1px solid rgba(245,158,11,0.15)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f59e0b', marginBottom: '0.5rem' }}>🪜 {t('Steps to Apply', 'దరఖాస్తు దశలు')}</div>
                <ol style={{ color: '#f0fdf4', fontSize: '0.85rem', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {(lang === 'te' ? selected.stepsTE : selected.steps).map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>
              <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                🌐 {t('Visit Official Website', 'అధికారిక వెబ్‌సైట్ సందర్శించండి')}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
