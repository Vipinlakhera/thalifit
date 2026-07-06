const express = require('express');
const User = require('../models/User');
const Food = require('../models/Food');
const auth = require('../middleware/auth');
const {
  calculateBMR,
  calculateTDEE,
  calculateTargetCalories,
  IDEAL_THALI_RATIOS,
} = require('../utils/calculations');

const router = express.Router();

// Pick a random food from a category matching diet/region, weighted toward matches
function pickFood(foods, category, region, dietType) {
  const pool = foods.filter(
    (f) =>
      f.thaliCategory === category &&
      (f.dietType === dietType || dietType === 'veg' && f.dietType === 'vegan') &&
      (region === 'any' || f.region === region || f.region === 'any')
  );
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Split target calories across 3 meals: breakfast 25%, lunch 40%, dinner 35%
const MEAL_SPLIT = { breakfast: 0.25, lunch: 0.4, dinner: 0.35 };

function buildMealFromCalories(foods, mealCalories, region, dietType) {
  const items = [];
  let remaining = mealCalories;

  for (const [category, ratio] of Object.entries(IDEAL_THALI_RATIOS)) {
    const targetCal = mealCalories * ratio;
    const food = pickFood(foods, category, region, dietType);
    if (!food) continue;
    const quantity = Math.max(0.5, Math.round((targetCal / food.caloriesPerUnit) * 2) / 2);
    items.push({
      food,
      quantity,
      estimatedCalories: Math.round(food.caloriesPerUnit * quantity),
    });
    remaining -= food.caloriesPerUnit * quantity;
  }

  return items;
}

// GET /api/plan/today - generates a suggested balanced thali plan for the user
router.get('/today', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { age, gender, heightCm, weightKg, activityLevel, goal, dietType, region } = user;
    if (!age || !gender || !heightCm || !weightKg) {
      return res.status(400).json({
        message: 'Complete your profile (age, gender, height, weight) to generate a plan',
      });
    }

    const bmr = calculateBMR({ gender, weightKg, heightCm, age });
    const tdee = calculateTDEE(bmr, activityLevel);
    const targetCalories = calculateTargetCalories(tdee, goal);

    const foods = await Food.find({});
    if (foods.length === 0) {
      return res.status(500).json({ message: 'Food database is empty. Run the seed script.' });
    }

    const plan = {};
    for (const [mealType, ratio] of Object.entries(MEAL_SPLIT)) {
      const mealCalories = targetCalories * ratio;
      plan[mealType] = {
        targetCalories: Math.round(mealCalories),
        items: buildMealFromCalories(foods, mealCalories, region, dietType),
      };
    }

    res.json({ targetCalories, plan });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
