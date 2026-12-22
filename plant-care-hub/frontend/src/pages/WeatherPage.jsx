import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CloudSun, Search, Thermometer, Droplets, Wind, AlertCircle, MapPin, Loader } from 'lucide-react';
import api from '../utils/api';
import { useNotifications } from '../context/NotificationContext';

export default function WeatherPage() {
  const { t, i18n } = useTranslation();
  const { addWeatherNotification } = useNotifications();
  const [city, setCity] = useState('Hyderabad');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    setLoading(true); setError('');
    try {
      const res = await api.get(`/weather?city=${encodeURIComponent(cityName)}&lang=${i18n.language}`);
      setData(res.data);
      // Fire weather-based notification for critical conditions
      if (['Rain','Thunderstorm','Snow'].includes(res.data.weatherMain)) {
        addWeatherNotification(res.data.weatherMain, res.data.city);
      }
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchWeather(city); }, [i18n.language]);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 backdrop-blur-sm rounded-2xl mb-4 border border-white/20">
          <CloudSun size={26} className="text-white" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white drop-shadow">{t('weather.title')}</h1>
        <p className="text-white/60 mt-2 text-sm">{t('weather.subtitle')}</p>
      </div>

      <form onSubmit={e => { e.preventDefault(); fetchWeather(city); }} className="flex gap-2">
        <div className="relative flex-1">
          <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input value={city} onChange={e => setCity(e.target.value)} placeholder={t('weather.searchCity')} className="input pl-9" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 px-5">
          {loading ? <Loader size={16} className="animate-spin" /> : <Search size={16} />}
          {t('weather.getAdvice')}
        </button>
      </form>

      {error && <div className="card flex items-center gap-2 text-red-200 text-sm"><AlertCircle size={16} />{error}</div>}
      {loading && !data && <div className="card flex items-center justify-center py-16"><Loader size={24} className="animate-spin text-white/60" /></div>}

      {data && (
        <div className="space-y-4 animate-slide-up">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">{data.city}, {data.country}</h2>
                <p className="text-white/60 text-sm capitalize">{data.weatherDescription}</p>
              </div>
              {data.icon && <img src={data.icon} alt={data.weatherMain} className="w-16 h-16" />}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Thermometer, label: t('weather.temperature'), value: `${data.temperature}°C`, color: 'text-orange-300' },
                { icon: Droplets, label: t('weather.humidity'), value: `${data.humidity}%`, color: 'text-blue-300' },
                { icon: Wind, label: t('weather.wind'), value: `${data.windSpeed} m/s`, color: 'text-white/60' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                  <Icon size={18} className={`${color} mx-auto mb-1`} />
                  <div className="font-semibold text-white text-sm">{value}</div>
                  <div className="text-xs text-white/50">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {data.advice && (
            <div className="card border-emerald-400/20">
              <h3 className="font-display font-semibold text-white text-lg mb-2">{data.advice.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4">{data.advice.advice}</p>
              {data.advice.tips?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-white/50 uppercase tracking-wide mb-2">{t('weather.tips')}</p>
                  <ul className="space-y-1.5">
                    {data.advice.tips.map((tip, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white/75">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />{tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {data.isMock && (
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-400/20 rounded-xl px-4 py-2.5 text-xs text-amber-200">
              <AlertCircle size={14} />{t('weather.mockNote')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
