import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2, Edit3, Check, X, Leaf } from 'lucide-react';
import HealthScore from './HealthScore';
import { getStatusColors, getStatus, computeHealthScore } from '../utils/healthUtils';
import api from '../utils/api';

export default function PlantCard({ plant, onDelete, onUpdate }) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [water, setWater] = useState(plant.waterLevel);
  const [sun, setSun] = useState(plant.sunlight);
  const [loading, setLoading] = useState(false);

  const status = getStatus(computeHealthScore(plant.waterLevel, plant.sunlight));
  const colors = getStatusColors(status);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const res = await api.put(`/plants/${plant._id}`, { waterLevel: water, sunlight: sun });
      onUpdate(res.data);
      setEditing(false);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this plant?')) return;
    try { await api.delete(`/plants/${plant._id}`); onDelete(plant._id); }
    catch (e) { console.error(e); }
  };

  return (
    <div className="plant-card-glass group animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colors.bg}`}>
            {plant.imageUrl
              ? <img src={plant.imageUrl} alt={plant.name} className="w-10 h-10 rounded-xl object-cover" />
              : <Leaf size={18} className={colors.text} />}
          </div>
          <div>
            <h3 className="font-display font-semibold text-white leading-tight drop-shadow">{plant.name}</h3>
            <p className="text-xs text-white/50 italic">{plant.species}</p>
          </div>
        </div>
        <span className={`badge ${colors.badge} text-xs`}>{t(`health.${status.toLowerCase()}`)}</span>
      </div>

      <HealthScore waterLevel={plant.waterLevel} sunlight={plant.sunlight} />

      {editing && (
        <div className="mt-4 space-y-3 pt-4 border-t border-white/15 animate-slide-up">
          <div>
            <label className="text-xs font-medium text-white/70 mb-1 block">💧 {t('dashboard.waterLevel')}: {water}%</label>
            <input type="range" min={0} max={100} value={water} onChange={e => setWater(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div>
            <label className="text-xs font-medium text-white/70 mb-1 block">☀️ {t('dashboard.sunlight')}: {sun}%</label>
            <input type="range" min={0} max={100} value={sun} onChange={e => setSun(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleUpdate} disabled={loading} className="btn-primary flex items-center gap-1 text-sm py-1.5 flex-1">
              <Check size={14} />{loading ? t('common.loading') : t('common.save')}
            </button>
            <button onClick={() => setEditing(false)} className="btn-secondary text-sm py-1.5 px-3">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {plant.notes && (
        <p className="mt-3 text-xs text-white/40 italic border-t border-white/10 pt-3 line-clamp-2">{plant.notes}</p>
      )}

      {!editing && (
        <div className="flex gap-2 mt-4 pt-3 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setEditing(true)} className="btn-secondary text-xs py-1.5 flex-1 flex items-center justify-center gap-1">
            <Edit3 size={12} />{t('dashboard.updateHealth')}
          </button>
          <button onClick={handleDelete} className="btn-danger flex items-center gap-1 py-1.5">
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
}
