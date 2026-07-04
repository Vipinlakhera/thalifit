const express = require('express');
const MealLog = require('../models/MealLog');
const Food = require('../models/Food');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { calculatePlateBalanceScore } = require('../utils/calculations');

const router = express.Router();

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

// POST /api/logs - log a meal (list of food ids + quantities)
router.post('/', auth, async (req, res, next) => {
  try {
    const { date, mealType, items } = req.body;
    if (!mealType || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'mealType and at least one item are required' });
    }

    const foodIds = items.map((i) => i.foodId);
    const foods = await Food.find({ _id: { $in: foodIds } });
    const foodMap = new Map(foods.map((f) => [f._id.toString(), f]));

    let totalCalories = 0, totalProteinG = 0, totalCarbsG = 0, totalFatG = 0;
    const categoryCalories = {};
    const logItems = [];

    for (const item of items) {
      const food = foodMap.get(item.foodId);
      if (!food) continue;
      const qty = item.quantity || 1;
      const cal = food.caloriesPerUnit * qty;

      totalCalories += cal;
      totalProteinG += food.proteinG * qty;
      totalCarbsG += food.carbsG * qty;
      totalFatG += food.fatG * qty;
      categoryCalories[food.thaliCategory] = (categoryCalories[food.thaliCategory] || 0) + cal;

      logItems.push({ food: food._id, quantity: qty });
    }

    if (logItems.length === 0) {
      return res.status(400).json({ message: 'No valid food items found' });
    }

    const plateBalanceScore = calculatePlateBalanceScore(categoryCalories);

    const log = await MealLog.create({
      user: req.userId,
      date: date || todayStr(),
      mealType,
      items: logItems,
      totalCalories: Math.round(totalCalories),
      totalProteinG: Math.round(totalProteinG),
      totalCarbsG: Math.round(totalCarbsG),
      totalFatG: Math.round(totalFatG),
      plateBalanceScore,
    });

    // Update streak: if user logs on a new day (consecutive), bump streak
    const user = await User.findById(req.userId);
    const today = todayStr();
    const last = user.lastLogDate ? user.lastLogDate.toISOString().slice(0, 10) : null;
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      user.streakCount = last === yesterday ? user.streakCount + 1 : 1;
      user.lastLogDate = new Date();
      await user.save();
    }

    const populated = await log.populate('items.food');
    res.status(201).json({ log: populated, streakCount: user.streakCount });
  } catch (err) {
    next(err);
  }
});

// GET /api/logs?date=YYYY-MM-DD
router.get('/', auth, async (req, res, next) => {
  try {
    const date = req.query.date || todayStr();
    const logs = await MealLog.find({ user: req.userId, date })
      .populate('items.food')
      .sort({ createdAt: 1 });

    const dayTotals = logs.reduce(
      (acc, log) => {
        acc.calories += log.totalCalories;
        acc.protein += log.totalProteinG;
        acc.carbs += log.totalCarbsG;
        acc.fat += log.totalFatG;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const avgPlateScore = logs.length
      ? Math.round(logs.reduce((s, l) => s + l.plateBalanceScore, 0) / logs.length)
      : 0;

    res.json({ logs, dayTotals, avgPlateScore, date });
  } catch (err) {
    next(err);
  }
});

// GET /api/logs/history?days=7 -> for progress charts
router.get('/history', auth, async (req, res, next) => {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    const startDate = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);

    const logs = await MealLog.find({ user: req.userId, date: { $gte: startDate } });

    const byDate = {};
    logs.forEach((log) => {
      if (!byDate[log.date]) {
        byDate[log.date] = { date: log.date, calories: 0, plateScores: [] };
      }
      byDate[log.date].calories += log.totalCalories;
      byDate[log.date].plateScores.push(log.plateBalanceScore);
    });

    const history = Object.values(byDate)
      .map((d) => ({
        date: d.date,
        calories: d.calories,
        avgPlateScore: Math.round(
          d.plateScores.reduce((a, b) => a + b, 0) / d.plateScores.length
        ),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    res.json({ history });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    const log = await MealLog.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!log) return res.status(404).json({ message: 'Log not found' });
    res.json({ message: 'Log deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
