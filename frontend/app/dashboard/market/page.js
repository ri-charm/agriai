'use client';
import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function MarketPage() {
  const [prices, setPrices] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [filterCrop, setFilterCrop] = useState('');
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/market/prices/latest`);
      const data = await res.json();
      setPrices(data.prices || []);
    } catch { setPrices([]); }
    setLoading(false);
  };

  const fetchHistory = async (cropName) => {
    setHistoryLoading(true);
    setSelectedCrop(cropName);
    try {
      const res = await fetch(`${API}/api/market/prices?crop=${cropName}&limit=15`);
      const data = await res.json();
      // Reverse to get chronological order (oldest to newest for chart)
      setHistory(data.prices ? [...data.prices].reverse() : []);
    } catch { setHistory([]); }
    setHistoryLoading(false);
  };

  const t = (en, te) => lang === 'te' ? te : en;
  const filtered = filterCrop ? prices.filter(p => p.crop.toLowerCase().includes(filterCrop.toLowerCase())) : prices;

  const chartData = {
    labels: history.map(h => h.date),
    datasets: [
      {
        label: `${selectedCrop} ${t('Price Trend', 'ధర ధోరణి')}`,
        data: history.map(h => h.price_per_quintal),
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#22c55e',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
      tooltip: {
        backgroundColor: '#111a14',
        titleColor: '#86efac',
        bodyColor: '#f0fdf4',
        borderColor: '#22c55e',
        borderWidth: 1,
      }
    },
    scales: {
      y: { grid: { color: 'rgba(34, 197, 94, 0.1)' }, ticks: { color: '#86efac' } },
      x: { grid: { display: false }, ticks: { color: '#86efac' } }
    }
  };

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        📊 {t('Market Prices', 'మార్కెట్ ధరలు')}
      </h1>
      <p style={{ color: '#86efac', opacity: 0.7, marginBottom: '1.5rem' }}>
        {t('Today\'s latest crop prices from major mandis across Andhra Pradesh & Telangana.', 'ఆంధ్రప్రదేశ్ & తెలంగాణలోని ప్రధాన మండీల నుండి నేటి తాజా పంట ధరలు.')}
      </p>

      {/* History Chart Section */}
      {selectedCrop && (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginBottom: '2rem', minHeight: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0fdf4' }}>
              📈 {selectedCrop} - {t('7-Day Price Trend', '7-రోజుల ధర ధోరణి')}
            </h2>
            <button className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setSelectedCrop(null)}>✕ {t('Close', 'ముగించు')}</button>
          </div>
          {historyLoading ? (
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#86efac' }}>⏳ {t('Loading chart...', 'చార్ట్ లోడ్ అవుతోంది...')}</div>
          ) : (
            <div style={{ height: '250px' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          className="input-field"
          style={{ maxWidth: 250 }}
          placeholder={t('🔍 Filter by crop...', '🔍 పంట ద్వారా వడపోత...')}
          value={filterCrop}
          onChange={e => setFilterCrop(e.target.value)}
        />
        <button className="btn-secondary" onClick={fetchPrices}>
          🔄 {t('Refresh', 'రిఫ్రెష్')}
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#86efac', opacity: 0.6 }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>{t('Loading market data...', 'మార్కెట్ డేటా లోడ్ అవుతోంది...')}</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {filtered.map((p, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.25rem', transition: 'all 0.2s', border: selectedCrop === p.crop ? '1px solid #22c55e' : undefined }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ color: '#f0fdf4', fontWeight: 700, fontSize: '1.1rem' }}>{p.crop}</h3>
                  <p style={{ color: '#86efac', fontSize: '0.75rem', opacity: 0.7 }}>{p.variety}</p>
                </div>
                <div className="badge badge-green" style={{ fontSize: '0.7rem' }}>📍 {p.market?.split(' ')[0]}</div>
              </div>
              <div style={{ borderTop: '1px solid rgba(34,197,94,0.1)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#22c55e' }}>
                  ₹ {p.price_per_quintal?.toFixed(0)}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#86efac', opacity: 0.6 }}>
                  {t('per Quintal (100 kg)', 'క్వింటాల్ కి (100 కి.గ్రా)')}
                </div>
              </div>
              <button 
                className={selectedCrop === p.crop ? "btn-primary" : "btn-secondary"} 
                style={{ width: '100%', fontSize: '0.85rem', padding: '0.5rem' }}
                onClick={() => fetchHistory(p.crop)}
              >
                📈 {t('View Trends', 'ధరలు చూడండి')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

