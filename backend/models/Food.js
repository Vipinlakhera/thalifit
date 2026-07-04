const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hindiName: { type: String, trim: true },
    // Which part of a traditional Indian thali this food fills.
    // This is the core differentiator of ThaliFit vs generic calorie apps.
    thaliCategory: {
      type: String,
      enum: ['anaj', 'dal_protein', 'sabzi', 'salad_raita', 'achar_chutney', 'mishtaan'],
      // anaj = roti/rice/grains, dal_protein = dal/paneer/meat/egg,
      // sabzi = cooked vegetable, salad_raita = raw veg/curd,
      // achar_chutney = condiments, mishtaan = sweet/dessert
      required: true,
    },
    region: {
      type: String,
      enum: ['north', 'south', 'east', 'west', 'any'],
      default: 'any',
    },
    dietType: {
      type: String,
      enum: ['veg', 'non_veg', 'eggetarian', 'vegan'],
      default: 'veg',
    },
    unit: { type: String, default: '1 serving' }, // e.g. "1 roti", "1 katori", "100g"
    caloriesPerUnit: { type: Number, required: true },
    proteinG: { type: Number, default: 0 },
    carbsG: { type: Number, default: 0 },
    fatG: { type: Number, default: 0 },
    fiberG: { type: Number, default: 0 },
  },
  { timestamps: true }
);

foodSchema.index({ thaliCategory: 1, region: 1, dietType: 1 });

module.exports = mongoose.model('Food', foodSchema);
