/**
 * Compute health score: (water * 0.6) + (sunlight * 0.4)
 */
export const computeHealthScore = (waterLevel, sunlight) => {
  return parseFloat((waterLevel * 0.6 + sunlight * 0.4).toFixed(1));
};

/**
 * Return status string based on score
 */
export const getStatus = (score) => {
  if (score >= 70) return 'Good';
  if (score >= 40) return 'Moderate';
  return 'Poor';
};

/**
 * Return Tailwind color classes based on status
 */
export const getStatusColors = (status) => {
  switch (status) {
    case 'Good':
      return {
        bg: 'bg-emerald-100',
        text: 'text-emerald-800',
        bar: 'bg-emerald-500',
        badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      };
    case 'Moderate':
      return {
        bg: 'bg-amber-100',
        text: 'text-amber-800',
        bar: 'bg-amber-500',
        badge: 'bg-amber-100 text-amber-700 border-amber-200',
      };
    default:
      return {
        bg: 'bg-red-100',
        text: 'text-red-800',
        bar: 'bg-red-500',
        badge: 'bg-red-100 text-red-700 border-red-200',
      };
  }
};
