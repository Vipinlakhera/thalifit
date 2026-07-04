const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },

    // Profile fields used for BMR/TDEE + thali plan calculation
    age: { type: Number, min: 5, max: 120 },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    heightCm: { type: Number, min: 50, max: 250 },
    weightKg: { type: Number, min: 20, max: 300 },
    activityLevel: {
      type: String,
      enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'],
      default: 'moderate',
    },
    goal: {
      type: String,
      enum: ['lose_weight', 'maintain', 'gain_weight', 'gain_muscle'],
      default: 'maintain',
    },
    dietType: {
      type: String,
      enum: ['veg', 'non_veg', 'eggetarian', 'vegan'],
      default: 'veg',
    },
    region: {
      type: String,
      enum: ['north', 'south', 'east', 'west', 'any'],
      default: 'any',
    },
    streakCount: { type: Number, default: 0 },
    lastLogDate: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
