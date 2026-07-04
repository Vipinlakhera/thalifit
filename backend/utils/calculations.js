/**
 * ThaliFit core calculations.
 *
 * Instead of generic "count your calories" logic, ThaliFit is built around
 * the traditional Indian thali structure. A balanced Indian plate is
 * roughly:
 *   - 25% anaj (grains: roti/rice)
 *   - 25% dal/protein (dal, paneer, egg, meat)
 *   - 35% sabzi (cooked vegetables)
 *   - 15% salad/raita (raw veg, curd)
 * This mirrors the ICMR-NIN "My Plate for the Day" guidance, adapted to
 * how Indian thalis are actually composed meal by meal.
 */

const IDEAL_THALI_RATIOS = {
  anaj: 0.25,
  dal_protein: 0.25,
  sabzi: 0.35,
  salad_raita: 0.15,
};

// Mifflin-St Jeor equation (widely used, more accurate than Harris-Benedict)
function calculateBMR({ gender, weightKg, heightCm, age }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === 'male') return base + 5;
  if (gender === 'female') return base - 161;
  return base - 78; // midpoint estimate for 'other'
}

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

function calculateTDEE(bmr, activityLevel) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return bmr * multiplier;
}

// Adjust target calories based on user's goal
function calculateTargetCalories(tdee, goal) {
  switch (goal) {
    case 'lose_weight':
      return Math.round(tdee - 500); // ~0.5kg/week deficit
    case 'gain_weight':
    case 'gain_muscle':
      return Math.round(tdee + 400);
    default:
      return Math.round(tdee);
  }
}

// Macro split (grams) based on goal, using target calories
function calculateMacroTargets(targetCalories, goal) {
  let proteinRatio, carbRatio, fatRatio;
  if (goal === 'gain_muscle') {
    proteinRatio = 0.3; carbRatio = 0.45; fatRatio = 0.25;
  } else if (goal === 'lose_weight') {
    proteinRatio = 0.3; carbRatio = 0.4; fatRatio = 0.3;
  } else {
    proteinRatio = 0.2; carbRatio = 0.55; fatRatio = 0.25;
  }
  return {
    proteinG: Math.round((targetCalories * proteinRatio) / 4),
    carbsG: Math.round((targetCalories * carbRatio) / 4),
    fatG: Math.round((targetCalories * fatRatio) / 9),
  };
}

/**
 * Signature ThaliFit metric.
 * Given the calorie contribution of each thali category in a logged meal,
 * scores 0-100 on how close the plate is to the ideal thali ratio.
 * Uses 1 - (sum of absolute deviations / 2) so a perfectly balanced plate
 * scores 100 and a plate made of a single category scores low.
 */
function calculatePlateBalanceScore(categoryCalories) {
  const totalCalories = Object.values(categoryCalories).reduce((a, b) => a + b, 0);
  if (totalCalories === 0) return 0;

  let deviation = 0;
  const categories = new Set([
    ...Object.keys(IDEAL_THALI_RATIOS),
    ...Object.keys(categoryCalories),
  ]);

  categories.forEach((cat) => {
    if (cat === 'achar_chutney' || cat === 'mishtaan') return; // extras, not scored
    const actualRatio = (categoryCalories[cat] || 0) / totalCalories;
    const idealRatio = IDEAL_THALI_RATIOS[cat] || 0;
    deviation += Math.abs(actualRatio - idealRatio);
  });

  const score = Math.max(0, 1 - deviation / 2) * 100;
  return Math.round(score);
}

module.exports = {
  IDEAL_THALI_RATIOS,
  calculateBMR,
  calculateTDEE,
  calculateTargetCalories,
  calculateMacroTargets,
  calculatePlateBalanceScore,
};
