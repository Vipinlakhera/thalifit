import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import PlateBalanceRing from '../components/PlateBalanceRing';

const CATEGORIES = [
  { value: '', label: 'Sab Categories' },
  { value: 'anaj', label: 'Anaj (Grain)' },
  { value: 'dal_protein', label: 'Dal/Protein' },
  { value: 'sabzi', label: 'Sabzi' },
  { value: 'salad_raita', label: 'Salad/Raita' },
  { value: 'achar_chutney', label: 'Achar/Chutney' },
  { value: 'mishtaan', label: 'Mishtaan (Dessert)' },
];

export default function LogMeal() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [mealType, setMealType] = useState('lunch');
  const [cart, setCart] = useState([]); // { food, quantity }
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const params = {};
    if (category) params.category = category;
    if (search) params.search = search;
    api.get('/foods', { params }).then((res) => setFoods(res.data.foods)).catch(() => setFoods([]));
  }, [category, search]);

  const addToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.food._id === food._id);
      if (existing) {
        return prev.map((c) => (c.food._id === food._id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { food, quantity: 1 }];
    });
  };

  const updateQty = (foodId, qty) => {
    setCart((prev) => prev.map((c) => (c.food._id === foodId ? { ...c, quantity: Math.max(0.5, qty) } : c)));
  };

  const removeFromCart = (foodId) => {
    setCart((prev) => prev.filter((c) => c.food._id !== foodId));
  };

  const cartCalories = cart.reduce((sum, c) => sum + c.food.caloriesPerUnit * c.quantity, 0);

  const submitLog = async () => {
    if (cart.length === 0) return;
    setSubmitting(true);
    setError('');
    setResult(null);
    try {
      const items = cart.map((c) => ({ foodId: c.food._id, quantity: c.quantity }));
      const res = await api.post('/logs', { mealType, items });
      setResult(res.data);
      setCart([]);
    } catch (err) {
      setError(err.response?.data?.message || 'Log save nahi ho paya');
    } finally {
      setSubmitting(false);
    }
  };

  const resultCategoryCalories = {};
  result?.log.items.forEach((item) => {
    const cat = item.food.thaliCategory;
    resultCategoryCalories[cat] = (resultCategoryCalories[cat] || 0) + item.food.caloriesPerUnit * item.quantity;
  });

  return (
    <div className="min-h-screen thali-plate">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="font-display font-800 text-2xl text-brinjal mb-4">Meal Log Karein</h1>

          <div className="flex flex-wrap gap-3 mb-4">
            <select value={mealType} onChange={(e) => setMealType(e.target.value)} className="px-3 py-2 rounded-lg border border-kansa/30 bg-white text-sm">
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2 rounded-lg border border-kansa/30 bg-white text-sm">
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <input
              type="text"
              placeholder="Food dhundein... (e.g. paneer)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 min-w-[180px] px-3 py-2 rounded-lg border border-kansa/30 bg-white text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
            {foods.map((food) => (
              <button
                key={food._id}
                onClick={() => addToCart(food)}
                className="text-left bg-white/70 hover:bg-white border border-kansa/20 rounded-xl p-3 transition-colors"
              >
                <p className="font-medium text-brinjal text-sm">{food.name}</p>
                <p className="text-xs text-brinjal/50">{food.unit} · {food.caloriesPerUnit} kcal</p>
              </button>
            ))}
            {foods.length === 0 && <p className="text-brinjal/50 text-sm col-span-2">Koi food nahi mila.</p>}
          </div>
        </div>

        <div>
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow p-5 border border-turmeric/20 sticky top-24">
            <h2 className="font-display font-700 text-brinjal mb-3">Aapki Thali ({mealType})</h2>
            {cart.length === 0 && <p className="text-brinjal/50 text-sm">Items add karein plate mein.</p>}
            <div className="space-y-3 mb-4">
              {cart.map((c) => (
                <div key={c.food._id} className="flex items-center justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-brinjal">{c.food.name}</p>
                    <p className="text-xs text-brinjal/50">{Math.round(c.food.caloriesPerUnit * c.quantity)} kcal</p>
                  </div>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={c.quantity}
                    onChange={(e) => updateQty(c.food._id, parseFloat(e.target.value) || 0.5)}
                    className="w-16 px-2 py-1 rounded border border-kansa/30 text-sm"
                  />
                  <button onClick={() => removeFromCart(c.food._id)} className="text-tamarind text-xs font-medium">Remove</button>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <p className="text-sm font-display font-700 text-brinjal mb-3 border-t border-kansa/20 pt-3">
                Total: {Math.round(cartCalories)} kcal
              </p>
            )}

            <button
              onClick={submitLog}
              disabled={cart.length === 0 || submitting}
              className="w-full bg-saffron hover:bg-turmeric text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Meal Log Karein'}
            </button>

            {error && <p className="text-tamarind text-sm mt-2">{error}</p>}
          </div>

          {result && (
            <div className="bg-white/70 backdrop-blur rounded-2xl shadow p-5 border border-turmeric/20 mt-4 flex flex-col items-center">
              <h3 className="font-display font-700 text-brinjal mb-2 self-start">Is Meal ka Plate Score</h3>
              <PlateBalanceRing categoryCalories={resultCategoryCalories} score={result.log.plateBalanceScore} size={160} />
              <p className="text-sm text-brinjal/60 mt-2">Streak: {result.streakCount} din</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
