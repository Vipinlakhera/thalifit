const mongoose = require('mongoose');

const mealLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true }, // YYYY-MM-DD, grouped by day
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'snack'],
      required: true,
    },
    items: [
      {
        food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
        quantity: { type: Number, default: 1 }, // multiplier of unit
      },
    ],
    // Snapshot totals computed at log time (avoids recomputation issues if food db changes)
    totalCalories: { type: Number, default: 0 },
    totalProteinG: { type: Number, default: 0 },
    totalCarbsG: { type: Number, default: 0 },
    totalFatG: { type: Number, default: 0 },
    // ThaliFit's signature metric: how balanced was this meal's plate (0-100)
    plateBalanceScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

mealLogSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('MealLog', mealLogSchema);
