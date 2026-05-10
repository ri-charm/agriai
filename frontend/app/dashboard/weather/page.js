'use client';
import { useState, useEffect } from 'react';
import Skeleton from '@/components/Skeleton';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function WeatherPage() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lang, setLang] = useState('en');
  const [coords, setCoords] = useState({ lat: 17.385, lon: 78.4867 });

  useEffect(() => {
    const stored = localStorage.getItem('agriai_farmer');
    if (stored) setLang(JSON.parse(stored).lang || 'en');
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    setLoading(true); setError('');
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API}/api/weather/current?lat=${coords.lat}&lon=${coords.lon}`),
        fetch(`${API}/api/weather/forecast?lat=${coords.lat}&lon=${coords.lon}`)
      ]);
      
      if (!currentRes.ok || !forecastRes.ok) throw new Error('API Error');
      
      setWeather(await currentRes.json());
      setForecast(await forecastRes.json());
    } catch (e) {
      setError('Could not fetch weather data. Check your API key and connection.');
    }
    setLoading(false);
  };

  const useMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      });
    }
  };

  const t = (en, te) => lang === 'te' ? te : en;

  // Filter forecast to get one entry per day (noonish)
  const dailyForecast = forecast?.forecast?.filter((_, i) => i % 8 === 0) || [];

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f0fdf4', marginBottom: '0.5rem' }}>
        🌦️ {t('Weather Update', 'వాతావరణ స్థితి')}
      </h1>
      
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: 150 }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: '#86efac', fontWeight: 600 }}>{t('Latitude', 'అక్షాంశం')}</label>
          <input className="input-field" type="number" value={coords.lat} onChange={e => setCoords(p => ({ ...p, lat: e.target.value }))} step="0.001" />
        </div>
        <div style={{ flex: 1, minWidth: 150 }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: '#86efac', fontWeight: 600 }}>{t('Longitude', 'రేఖాంశం')}</label>
          <input className="input-field" type="number" value={coords.lon} onChange={e => setCoords(p => ({ ...p, lon: e.target.value }))} step="0.001" />
        </div>
        <button className="btn-secondary" onClick={useMyLocation}>📍 {t('Use My Location', 'నా స్థానాన్ని వాడు')}</button>
        <button className="btn-primary" onClick={fetchWeather} disabled={loading}>
          {loading ? '⏳...' : `🔍 ${t('Refresh Data', 'డేటాను రిఫ్రెష్ చేయండి')}`}
        </button>
      </div>

      {error && <div style={{ color: '#f87171', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', padding: '1rem', borderRadius: '0.75rem', marginBottom: '1rem' }}>{t('Could not fetch weather data. Check your connection.', 'వాతావరణ డేటాను పొందలేకపోయాము. మీ కనెక్షన్ తనిఖీ చేయండి.')}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1.5rem', alignItems: 'start' }}>
        {/* Current Weather */}
        <div>
          {loading ? <Skeleton style={{ height: '300px' }} /> : weather && (
            <div className="glass-card fade-in" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>
                <img src={`https://openweathermap.org/img/wn/${forecast?.forecast[0]?.icon}@4x.png`} alt="weather icon" style={{ margin: '0 auto', width: 120 }} />
              </div>
              <h2 style={{ fontSize: '1.75rem', color: '#f0fdf4', fontWeight: 700 }}>{weather.city}</h2>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#22c55e', margin: '0.5rem 0' }}>{weather.temperature}°C</div>
              <p style={{ color: '#86efac', fontWeight: 600 }}>{weather.description}</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                <div style={{ background: 'rgba(34,197,94,0.05)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#86efac' }}>{t('Humidity', 'తేమ')}</div>
                  <div style={{ fontWeight: 700 }}>{weather.humidity}%</div>
                </div>
                <div style={{ background: 'rgba(34,197,94,0.05)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#86efac' }}>{t('Wind', 'గాలి')}</div>
                  <div style={{ fontWeight: 700 }}>{weather.wind_speed} m/s</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 5-Day Forecast */}
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0fdf4', marginBottom: '1rem' }}>
            📅 {t('5-Day Forecast', '5-రోజుల ముందస్తు సమాచారం')}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {loading ? [1, 2, 3, 4, 5].map(i => <Skeleton key={i} style={{ height: '60px' }} />) : dailyForecast.map((f, i) => (
              <div key={i} className="glass-card" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ width: '80px', fontWeight: 600, color: '#86efac' }}>
                  {new Date(f.dt * 1000).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short', day: 'numeric' })}
                </div>
                <img src={`https://openweathermap.org/img/wn/${f.icon}.png`} alt="icon" style={{ width: 40 }} />
                <div style={{ width: '100px', textAlign: 'center', fontSize: '0.85rem' }}>{f.description}</div>
                <div style={{ fontWeight: 800, color: '#22c55e', fontSize: '1.1rem', width: '60px', textAlign: 'right' }}>
                  {Math.round(f.temp)}°C
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

