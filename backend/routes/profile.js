const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { calculateBMR, calculateTDEE, calculateTargetCalories, calculateMacroTargets } = require('../utils/calculations');

const router = express.Router();

router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

router.put('/me', auth, async (req, res, next) => {
  try {
    const allowedFields = [
      'age', 'gender', 'heightCm', 'weightKg',
      'activityLevel', 'goal', 'dietType', 'region', 'name',
    ];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

// Returns BMR/TDEE/target calorie + macro breakdown for the logged-in user
router.get('/targets', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { age, gender, heightCm, weightKg, activityLevel, goal } = user;
    if (!age || !gender || !heightCm || !weightKg) {
      return res.status(400).json({
        message: 'Complete your profile (age, gender, height, weight) to see targets',
      });
    }

    const bmr = calculateBMR({ gender, weightKg, heightCm, age });
    const tdee = calculateTDEE(bmr, activityLevel);
    const targetCalories = calculateTargetCalories(tdee, goal);
    const macros = calculateMacroTargets(targetCalories, goal);

    res.json({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories,
      macros,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
