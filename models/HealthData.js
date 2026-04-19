const mongoose = require('mongoose');

const HealthDataSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  steps: { type: Number, default: 0 },
  water: { type: Number, default: 0 }, // glasses of water
  sleep: { type: Number, default: 0 }, // hours
  mood: { type: String, default: 'Neutral' }, // e.g., Happy, Neutral, Sad, Energetic
  date: { type: Date, default: Date.now }
});

// Compound index to allow one health data entry per user per day usually, but let's keep it simple for now.
module.exports = mongoose.model('HealthData', HealthDataSchema);
