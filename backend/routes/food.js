const express = require('express');
const Food = require('../models/Food');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/foods?category=sabzi&region=north&dietType=veg&search=paneer
router.get('/', auth, async (req, res, next) => {
  try {
    const { category, region, dietType, search } = req.query;
    const filter = {};
    if (category) filter.thaliCategory = category;
    if (region && region !== 'any') filter.region = { $in: [region, 'any'] };
    if (dietType) filter.dietType = dietType;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const foods = await Food.find(filter).sort({ name: 1 }).limit(200);
    res.json({ foods, count: foods.length });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json({ food });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
