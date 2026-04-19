const express = require('express');
const Habit = require('../models/Habit');
const auth = require('../middleware/auth');
const router = express.Router();

// Set new habit goal
router.post('/', auth, async (req, res) => {
  try {
    const { goal } = req.body;
    const habit = new Habit({
      userId: req.user._id,
      goal,
      status: 'pending'
    });
    await habit.save();
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user habits
router.get('/', auth, async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const habits = await Habit.find({ userId: req.user._id, date: { $gte: startOfDay } });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update status
router.put('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status },
      { new: true }
    );
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
