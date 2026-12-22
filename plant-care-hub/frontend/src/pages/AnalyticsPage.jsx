import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { BarChart3, TrendingUp, Leaf, AlertCircle, Loader } from 'lucide-react';
import api from '../utils/api';
import { getStatusColors } from '../utils/healthUtils';

const STATUS_COLORS = { Good:'#10b981', Moderate:'#f59e0b', Poor:'#ef4444' };

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/90 backdrop-blur-sm border border-stone-200 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-medium text-stone-700">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

export default function AnalyticsPage() {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/analytics').then(res => setData(res.data)).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center py-32"><Loader size={28} className="animate-spin text-white/60" /></div>;
  if (error) return <div className="card text-red-200 text-sm flex items-center gap-2 max-w-md mx-auto mt-8"><AlertCircle size={16}/>{error}</div>;

  const statCards = [
    { label: t('analytics.totalPlants'), value: data.totalPlants, icon: Leaf, color: 'text-emerald-300' },
    { label: t('analytics.avgHealth'), value: data.averageHealth, icon: TrendingUp, color: 'text-blue-300' },
    { label: t('analytics.healthy'), value: data.healthyCount, icon: BarChart3, color: 'text-green-300' },
    { label: t('analytics.poor'), value: data.poorCount, icon: AlertCircle, color: 'text-red-300' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="font-display text-3xl font-bold text-white drop-shadow">{t('analytics.title')}</h1>
        <p className="text-white/60 mt-1 text-sm">{t('analytics.subtitle')}</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card text-center">
            <Icon size={20} className={`${color} mx-auto mb-2`} />
            <div className="font-display text-3xl font-bold text-white">{value}</div>
            <div className="text-xs text-white/50 mt-1">{label}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 className="font-display font-semibold text-white mb-6">{t('analytics.healthTrend')}</h2>
        {data.healthTrend?.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data.healthTrend} margin={{ top:5, right:20, left:0, bottom:5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" tick={{ fontSize:12, fill:'rgba(255,255,255,0.5)' }} />
              <YAxis domain={[0,100]} tick={{ fontSize:12, fill:'rgba(255,255,255,0.5)' }} />
              <Tooltip content={<GlassTooltip />} />
              <Line type="monotone" dataKey="avgScore" name="Avg Score" stroke="#10b981" strokeWidth={2.5} dot={{ fill:'#10b981', strokeWidth:2, r:4 }} activeDot={{ r:6, fill:'#059669' }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="py-16 text-center text-white/30 text-sm">
            <TrendingUp size={32} className="mx-auto mb-3 opacity-30" />
            {t('analytics.noHistory')}
          </div>
        )}
      </div>
      {data.plantScores?.length > 0 && (
        <div className="card">
          <h2 className="font-display font-semibold text-white mb-6">{t('analytics.plantScores')}</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.plantScores} margin={{ top:5, right:20, left:0, bottom:5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" tick={{ fontSize:11, fill:'rgba(255,255,255,0.5)' }} />
              <YAxis domain={[0,100]} tick={{ fontSize:11, fill:'rgba(255,255,255,0.5)' }} />
              <Tooltip content={<GlassTooltip />} />
              <Bar dataKey="healthScore" name="Health" radius={[6,6,0,0]}>
                {data.plantScores.map((entry) => <Cell key={entry.id} fill={STATUS_COLORS[entry.status] || '#6b7280'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-4 justify-center">
            {Object.entries(STATUS_COLORS).map(([status, color]) => (
              <div key={status} className="flex items-center gap-1.5 text-xs text-white/50">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                {t(`health.${status.toLowerCase()}`)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
