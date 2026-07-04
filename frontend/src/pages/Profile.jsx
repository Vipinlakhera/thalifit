import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    age: '', gender: 'male', heightCm: '', weightKg: '',
    activityLevel: 'moderate', goal: 'maintain', dietType: 'veg', region: 'any',
  });
  const [saved, setSaved] = useState(false);
  const [targets, setTargets] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        age: user.age || '', gender: user.gender || 'male',
        heightCm: user.heightCm || '', weightKg: user.weightKg || '',
        activityLevel: user.activityLevel || 'moderate', goal: user.goal || 'maintain',
        dietType: user.dietType || 'veg', region: user.region || 'any',
      }));
    }
  }, [user]);

  const loadTargets = async () => {
    try {
      const res = await api.get('/profile/targets');
      setTargets(res.data);
    } catch {
      setTargets(null);
    }
  };

  useEffect(() => { loadTargets(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.put('/profile/me', form);
      await refreshUser();
      await loadTargets();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  };

  return (
    <div className="min-h-screen thali-plate">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-display font-800 text-2xl text-brinjal mb-1">Apni Profile Complete Karein</h1>
        <p className="text-brinjal/60 text-sm mb-6">Yeh info se aapka BMR, calorie target aur thali plan banega.</p>

        <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur rounded-2xl shadow p-6 space-y-5 border border-turmeric/20">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Age</label>
              <input type="number" required min="5" max="120" value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Gender</label>
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Height (cm)</label>
              <input type="number" required min="50" max="250" value={form.heightCm}
                onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Weight (kg)</label>
              <input type="number" required min="20" max="300" value={form.weightKg}
                onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Activity Level</label>
              <select value={form.activityLevel} onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white">
                <option value="sedentary">Sedentary (desk job)</option>
                <option value="light">Light (1-3 din exercise)</option>
                <option value="moderate">Moderate (3-5 din)</option>
                <option value="active">Active (6-7 din)</option>
                <option value="very_active">Very Active (physical job)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Goal</label>
              <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white">
                <option value="lose_weight">Weight Kam Karna</option>
                <option value="maintain">Maintain Karna</option>
                <option value="gain_weight">Weight Badhana</option>
                <option value="gain_muscle">Muscle Banana</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Diet Type</label>
              <select value={form.dietType} onChange={(e) => setForm({ ...form, dietType: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white">
                <option value="veg">Vegetarian</option>
                <option value="non_veg">Non-Vegetarian</option>
                <option value="eggetarian">Eggetarian</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brinjal mb-1">Region (thali style)</label>
              <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-kansa/30 bg-white">
                <option value="any">Koi bhi</option>
                <option value="north">North Indian</option>
                <option value="south">South Indian</option>
                <option value="east">East Indian</option>
                <option value="west">West Indian</option>
              </select>
            </div>
          </div>

          {error && <p className="text-tamarind text-sm">{error}</p>}

          <button type="submit" className="bg-saffron hover:bg-turmeric text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
            Save Profile
          </button>
          {saved && <span className="ml-3 text-chutney text-sm font-medium">Saved ✓</span>}
        </form>

        {targets && (
          <div className="mt-6 bg-brinjal text-cream rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-cream/60">BMR</p>
              <p className="font-display font-800 text-xl">{targets.bmr}</p>
            </div>
            <div>
              <p className="text-xs text-cream/60">TDEE</p>
              <p className="font-display font-800 text-xl">{targets.tdee}</p>
            </div>
            <div>
              <p className="text-xs text-cream/60">Target Calories</p>
              <p className="font-display font-800 text-xl text-turmeric">{targets.targetCalories}</p>
            </div>
            <div>
              <p className="text-xs text-cream/60">Protein Target</p>
              <p className="font-display font-800 text-xl">{targets.macros.proteinG}g</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
