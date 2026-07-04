import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';

const MEAL_LABELS = { breakfast: 'Nashta (Breakfast)', lunch: 'Lunch', dinner: 'Dinner' };
const CATEGORY_LABELS = {
  anaj: 'Anaj (Grain)', dal_protein: 'Dal/Protein', sabzi: 'Sabzi', salad_raita: 'Salad/Raita',
};

export default function PlanToday() {
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPlan = () => {
    setLoading(true);
    setError('');
    api.get('/plan/today')
      .then((res) => setPlan(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Plan generate nahi ho paya'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPlan(); }, []);

  return (
    <div className="min-h-screen thali-plate">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-display font-800 text-2xl text-brinjal">Aaj ki Thali</h1>
          <button onClick={fetchPlan} className="text-sm bg-saffron hover:bg-turmeric text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Naya Plan Banayein
          </button>
        </div>
        <p className="text-brinjal/60 text-sm mb-6">
          Ye plan aapki calorie target ko ideal thali ratio (25% anaj, 25% dal/protein, 35% sabzi, 15% salad) ke hisaab se banaya gaya hai.
        </p>

        {loading && <p className="text-brinjal/60">Loading...</p>}
        {error && (
          <div className="bg-tamarind/10 border border-tamarind text-tamarind rounded-xl p-4 text-sm">{error}</div>
        )}

        {plan && (
          <div className="space-y-6">
            <div className="bg-brinjal text-cream rounded-2xl p-5 flex items-center justify-between">
              <span className="font-display font-700">Total Target</span>
              <span className="font-display font-800 text-2xl text-turmeric">{plan.targetCalories} kcal</span>
            </div>

            {Object.entries(plan.plan).map(([mealType, meal]) => (
              <div key={mealType} className="bg-white/70 backdrop-blur rounded-2xl shadow p-6 border border-turmeric/20">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-700 text-lg text-brinjal">{MEAL_LABELS[mealType]}</h2>
                  <span className="text-sm text-brinjal/60">~{meal.targetCalories} kcal</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {meal.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-cream rounded-lg px-4 py-3 border border-kansa/20">
                      <div>
                        <p className="font-medium text-brinjal text-sm">{item.food.name}</p>
                        <p className="text-xs text-brinjal/50">{CATEGORY_LABELS[item.food.thaliCategory]} · {item.quantity} × {item.food.unit}</p>
                      </div>
                      <span className="text-sm font-display font-700 text-saffron">{item.estimatedCalories} kcal</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
