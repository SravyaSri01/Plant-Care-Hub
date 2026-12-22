import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Leaf, TrendingUp, Sprout } from 'lucide-react';
import PlantCard from '../components/PlantCard';
import AddPlantModal from '../components/AddPlantModal';
import api from '../utils/api';
import { computeHealthScore } from '../utils/healthUtils';

export default function Dashboard() {
  const { t } = useTranslation();
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/plants').then(res => setPlants(res.data || [])).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const avgHealth = plants.length
    ? (plants.reduce((s, p) => s + computeHealthScore(p.waterLevel, p.sunlight), 0) / plants.length).toFixed(1) : 0;

  const handleAdd = (plant) => setPlants((prev) => [plant, ...prev]);
  const handleDelete = (id) => setPlants((prev) => prev.filter((p) => p._id !== id));
  const handleUpdate = (updated) => setPlants((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero glass panel */}
      <div className="card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 to-emerald-700/20 rounded-2xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2 drop-shadow-lg">
              {t('dashboard.title')} 🌿
            </h1>
            <p className="text-white/70 text-sm">{t('dashboard.subtitle')}</p>
          </div>
          <button onClick={() => setShowModal(true)}
            className="bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-white/30 border border-white/30 transition-all self-start sm:self-auto">
            <Plus size={16} /> {t('nav.addPlant')}
          </button>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-4 mt-8">
          {[
            { icon: Sprout, label: t('dashboard.totalPlants'), value: plants.length },
            { icon: TrendingUp, label: t('dashboard.avgHealth'), value: avgHealth },
            { icon: Leaf, label: t('health.good'), value: plants.filter(p => computeHealthScore(p.waterLevel,p.sunlight)>=70).length },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
              <Icon size={20} className="text-emerald-300 mb-2" />
              <div className="text-2xl font-display font-bold text-white">{value}</div>
              <div className="text-xs text-white/60 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Plants grid */}
      <div>
        <h2 className="section-heading">{t('dashboard.myPlants')}</h2>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3].map(i => (
              <div key={i} className="plant-card-glass animate-pulse">
                <div className="h-4 bg-white/20 rounded w-3/4 mb-3" />
                <div className="h-3 bg-white/15 rounded w-1/2 mb-4" />
                <div className="h-2 bg-white/15 rounded mb-2" />
                <div className="h-2 bg-white/15 rounded w-3/4" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="card border-red-400/30 bg-red-500/10 text-red-200 text-sm">{error}</div>
        )}

        {!loading && !error && plants.length === 0 && (
          <div className="card text-center py-16 border-dashed border-2 border-white/20">
            <Leaf size={40} className="text-white/40 mx-auto mb-3" />
            <p className="text-white/70 text-sm">{t('dashboard.addFirstPlant')}</p>
            <button onClick={() => setShowModal(true)} className="btn-primary mt-4 inline-flex items-center gap-2">
              <Plus size={14} /> {t('nav.addPlant')}
            </button>
          </div>
        )}

        {!loading && plants.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {plants.map((plant) => (
              <PlantCard key={plant._id} plant={plant} onDelete={handleDelete} onUpdate={handleUpdate} />
            ))}
          </div>
        )}
      </div>

      {showModal && <AddPlantModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
    </div>
  );
}
