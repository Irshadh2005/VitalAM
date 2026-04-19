const express = require('express');
const HealthData = require('../models/HealthData');
const auth = require('../middleware/auth');
const router = express.Router();

// Save or update health logs for the current day
router.post('/', auth, async (req, res) => {
  try {
    const { steps, water, sleep, mood } = req.body;
    
    // For simplicity, we just create a new record. In a real app, you might want to find and update today's existing record.
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    let healthData = await HealthData.findOne({
      userId: req.user._id,
      date: { $gte: startOfDay }
    });

    if (healthData) {
      // Update
      if (steps !== undefined) healthData.steps = steps;
      if (water !== undefined) healthData.water = water;
      if (sleep !== undefined) healthData.sleep = sleep;
      if (mood !== undefined) healthData.mood = mood;
      await healthData.save();
    } else {
      // Create
      healthData = new HealthData({
        userId: req.user._id,
        steps: steps || 0,
        water: water || 0,
        sleep: sleep || 0,
        mood: mood || 'Neutral'
      });
      await healthData.save();
    }

    res.json(healthData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch user health logs
router.get('/', auth, async (req, res) => {
  try {
    const data = await HealthData.find({ userId: req.user._id }).sort({ date: -1 }).limit(7);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
