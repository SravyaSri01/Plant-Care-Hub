const asyncHandler = require('express-async-handler');
const Plant = require('../models/plantModel');

// @desc  Get analytics summary
// @route GET /api/analytics
const getAnalytics = asyncHandler(async (req, res) => {
  const plants = await Plant.find();

  if (plants.length === 0) {
    return res.json({
      success: true,
      data: {
        totalPlants: 0,
        averageHealth: 0,
        healthyCount: 0,
        moderateCount: 0,
        poorCount: 0,
        plantScores: [],
        healthTrend: [],
      },
    });
  }

  // Compute scores for each plant
  const plantScores = plants.map((p) => ({
    id: p._id,
    name: p.name,
    species: p.species,
    healthScore: p.healthScore,
    status: p.status,
    waterLevel: p.waterLevel,
    sunlight: p.sunlight,
    history: p.healthHistory.slice(-7), // Last 7 entries for trend chart
  }));

  const averageHealth = parseFloat(
    (plantScores.reduce((sum, p) => sum + p.healthScore, 0) / plants.length).toFixed(1)
  );

  const healthyCount = plantScores.filter((p) => p.status === 'Good').length;
  const moderateCount = plantScores.filter((p) => p.status === 'Moderate').length;
  const poorCount = plantScores.filter((p) => p.status === 'Poor').length;

  // Aggregate health trend across all plants (last 7 records)
  const maxHistory = Math.max(...plants.map((p) => p.healthHistory.length));
  const healthTrend = Array.from({ length: Math.min(maxHistory, 7) }, (_, i) => {
    const scores = plants
      .map((p) => p.healthHistory[p.healthHistory.length - Math.min(maxHistory, 7) + i])
      .filter(Boolean)
      .map((h) => h.score);
    const avg = scores.length ? parseFloat((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)) : null;
    return { day: `Day ${i + 1}`, avgScore: avg };
  }).filter((d) => d.avgScore !== null);

  res.json({
    success: true,
    data: {
      totalPlants: plants.length,
      averageHealth,
      healthyCount,
      moderateCount,
      poorCount,
      plantScores,
      healthTrend,
    },
  });
});

module.exports = { getAnalytics };
