const mongoose = require('mongoose');

// Health score is computed from waterLevel and sunlight
const plantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, required: true, trim: true },
    waterLevel: { type: Number, required: true, min: 0, max: 100, default: 50 },
    sunlight: { type: Number, required: true, min: 0, max: 100, default: 50 },
    imageUrl: { type: String, default: '' },
    notes: { type: String, default: '', maxlength: 500 },
    // Health score history for analytics
    healthHistory: [
      {
        score: { type: Number },
        recordedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Virtual: compute health score on the fly
plantSchema.virtual('healthScore').get(function () {
  return parseFloat((this.waterLevel * 0.6 + this.sunlight * 0.4).toFixed(1));
});

// Virtual: derive status from score
plantSchema.virtual('status').get(function () {
  const score = this.healthScore;
  if (score >= 70) return 'Good';
  if (score >= 40) return 'Moderate';
  return 'Poor';
});

// Ensure virtuals are included in JSON output
plantSchema.set('toJSON', { virtuals: true });
plantSchema.set('toObject', { virtuals: true });

// Before saving, push current score into history
plantSchema.pre('save', function (next) {
  const score = parseFloat((this.waterLevel * 0.6 + this.sunlight * 0.4).toFixed(1));
  this.healthHistory.push({ score, recordedAt: new Date() });
  // Keep only last 30 records
  if (this.healthHistory.length > 30) {
    this.healthHistory = this.healthHistory.slice(-30);
  }
  next();
});

module.exports = mongoose.model('Plant', plantSchema);
