import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Search, Droplets, Sun, RefreshCw, AlertCircle, Loader } from 'lucide-react';
import api from '../utils/api';

const waterColor = w => ({ Minimum:'bg-amber-500/20 text-amber-200', Average:'bg-blue-500/20 text-blue-200', Frequent:'bg-sky-500/20 text-sky-200' }[w] || 'bg-white/10 text-white/60');

export default function LibraryPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMock, setIsMock] = useState(false);

  const fetchPlants = async (q = '') => {
    setLoading(true); setError('');
    try {
      const res = await api.get(`/library?q=${encodeURIComponent(q)}`);
      setPlants(res.data || []); setIsMock(res.isMock);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPlants(); }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 backdrop-blur-sm rounded-2xl mb-4 border border-white/20">
          <BookOpen size={26} className="text-white" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white drop-shadow">{t('library.title')}</h1>
        <p className="text-white/60 mt-2 text-sm">{t('library.subtitle')}</p>
      </div>

      <form onSubmit={e => { e.preventDefault(); fetchPlants(query); }} className="flex gap-2 max-w-lg mx-auto">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t('library.searchPlaceholder')} className="input pl-9" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
          {loading ? <Loader size={16} className="animate-spin" /> : <Search size={16} />}{t('common.search')}
        </button>
      </form>

      {isMock && <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-400/20 rounded-xl px-4 py-2.5 text-xs text-amber-200 max-w-lg mx-auto"><AlertCircle size={14}/>{t('library.mockNote')}</div>}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="plant-card-glass animate-pulse"><div className="h-16 bg-white/10 rounded-xl mb-3"/><div className="h-4 bg-white/10 rounded w-3/4 mb-2"/><div className="h-3 bg-white/10 rounded w-1/2"/></div>)}
        </div>
      ) : plants.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen size={40} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-sm">{t('library.noResults')}</p>
          <button onClick={() => { setQuery(''); fetchPlants(''); }} className="btn-secondary mt-3 inline-flex items-center gap-2 text-sm text-stone-700">
            <RefreshCw size={14}/>Reset
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {plants.map(plant => (
            <div key={plant.id} className="plant-card-glass animate-slide-up space-y-3">
              <div className="h-20 bg-white/10 rounded-xl flex items-center justify-center overflow-hidden border border-white/10">
                {plant.imageUrl ? <img src={plant.imageUrl} alt={plant.name} className="w-full h-full object-cover rounded-xl"/> : <span className="text-3xl">🌿</span>}
              </div>
              <div>
                <h3 className="font-display font-semibold text-white leading-tight">{plant.name}</h3>
                <p className="text-xs text-white/40 italic">{plant.scientificName}</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <Droplets size={11} className="text-blue-300"/>
                  <span className="text-white/50">{t('library.watering')}:</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${waterColor(plant.watering)}`}>{plant.watering}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Sun size={11} className="text-amber-300"/>
                  <span className="text-white/50">{t('library.sunlight')}:</span>
                  <span className="text-white/70 truncate">{plant.sunlight}</span>
                </div>
              </div>
              {plant.family && <p className="text-xs text-white/25 border-t border-white/10 pt-2">{t('library.family')}: {plant.family}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
