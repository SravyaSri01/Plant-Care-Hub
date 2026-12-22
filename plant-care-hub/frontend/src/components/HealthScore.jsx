import React from 'react';
import { useTranslation } from 'react-i18next';
import { computeHealthScore, getStatus, getStatusColors } from '../utils/healthUtils';

export default function HealthScore({ waterLevel, sunlight, compact = false }) {
  const { t } = useTranslation();
  const score = computeHealthScore(waterLevel, sunlight);
  const status = getStatus(score);
  const colors = getStatusColors(status);
  const statusLabel = t(`health.${status.toLowerCase()}`);

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-white/15 rounded-full h-1.5">
          <div className={`h-1.5 rounded-full ${colors.bar} transition-all duration-700`} style={{ width: `${score}%` }} />
        </div>
        <span className={`text-xs font-semibold ${colors.text}`}>{score}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/70">{t('health.score')}</span>
        <div className="flex items-center gap-2">
          <span className={`badge ${colors.badge}`}>{statusLabel}</span>
          <span className="font-display font-bold text-2xl text-white drop-shadow">{score}</span>
          <span className="text-white/40 text-sm">/100</span>
        </div>
      </div>
      <div className="bg-white/15 rounded-full h-3 overflow-hidden">
        <div className={`h-3 rounded-full ${colors.bar} transition-all duration-700 ease-out`} style={{ width: `${score}%` }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-white/60">💧 {t('dashboard.waterLevel')}</span>
            <span className="font-medium text-white/80">{waterLevel}%</span>
          </div>
          <div className="bg-white/15 rounded-full h-1.5">
            <div className="h-1.5 rounded-full bg-blue-400 transition-all duration-700" style={{ width: `${waterLevel}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-white/60">☀️ {t('dashboard.sunlight')}</span>
            <span className="font-medium text-white/80">{sunlight}%</span>
          </div>
          <div className="bg-white/15 rounded-full h-1.5">
            <div className="h-1.5 rounded-full bg-amber-400 transition-all duration-700" style={{ width: `${sunlight}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
