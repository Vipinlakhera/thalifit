import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PlateBalanceRing from '../components/PlateBalanceRing';

export default function Dashboard() {
  const { user } = useAuth();
  const [logsData, setLogsData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/logs')
      .then((res) => setLogsData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load today\u2019s data'));
  }, []);

  // Build category calorie breakdown for the ring from today's logs
  const categoryCalories = {};
  logsData?.logs.forEach((log) => {
    log.items.forEach((item) => {
      const cat = item.food.thaliCategory;
      const cal = item.food.caloriesPerUnit * item.quantity;
      categoryCalories[cat] = (categoryCalories[cat] || 0) + cal;
    });
  });

  const profileIncomplete = user && (!user.age || !user.heightCm || !user.weightKg);

  return (
    <div className="min-h-screen thali-plate">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="font-display font-800 text-2xl text-brinjal mb-1">Namaste, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-brinjal/60 text-sm mb-6">Aaj ka thali balance dekhte hain.</p>

        {profileIncomplete && (
          <div className="bg-turmeric/20 border border-turmeric text-brinjal rounded-xl p-4 mb-6 flex items-center justify-between">
            <p className="text-sm">Apni profile complete karein taaki hum aapka personalised thali plan bana saken.</p>
            <Link to="/profile" className="bg-saffron text-white px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ml-4">
              Complete Karein
            </Link>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow p-6 border border-turmeric/20 flex flex-col items-center">
            <h2 className="font-display font-700 text-brinjal mb-2 self-start">Aaj ka Plate Balance</h2>
            {logsData && logsData.logs.length > 0 ? (
              <PlateBalanceRing categoryCalories={categoryCalories} score={logsData.avgPlateScore} />
            ) : (
              <p className="text-brinjal/60 text-sm py-10 text-center">Abhi tak koi meal log nahi hui. <Link to="/log" className="text-saffron font-semibold">Log karein</Link></p>
            )}
          </div>

          <div className="bg-white/70 backdrop-blur rounded-2xl shadow p-6 border border-turmeric/20">
            <h2 className="font-display font-700 text-brinjal mb-4">Aaj ke Totals</h2>
            {logsData ? (
              <div className="space-y-3">
                <StatRow label="Calories" value={`${logsData.dayTotals.calories} kcal`} />
                <StatRow label="Protein" value={`${logsData.dayTotals.protein} g`} />
                <StatRow label="Carbs" value={`${logsData.dayTotals.carbs} g`} />
                <StatRow label="Fat" value={`${logsData.dayTotals.fat} g`} />
              </div>
            ) : (
              <p className="text-brinjal/60 text-sm">Loading...</p>
            )}
          </div>

          <div className="bg-brinjal text-cream rounded-2xl shadow p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-700 mb-2">Streak</h2>
              <p className="text-4xl font-display font-800 text-turmeric">{user?.streakCount || 0}</p>
              <p className="text-cream/70 text-sm mt-1">din lagatar log kiya</p>
            </div>
            <div className="mt-6 space-y-2">
              <Link to="/plan" className="block bg-turmeric text-brinjal text-center font-semibold py-2 rounded-lg hover:bg-turmeric/80 transition-colors">
                Aaj ki Thali Dekhein
              </Link>
              <Link to="/log" className="block bg-cream/10 text-cream text-center font-semibold py-2 rounded-lg hover:bg-cream/20 transition-colors border border-cream/20">
                Meal Log Karein
              </Link>
            </div>
          </div>
        </div>

        {error && <p className="text-tamarind text-sm mt-4">{error}</p>}
      </div>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between items-center border-b border-kansa/20 pb-2">
      <span className="text-brinjal/70 text-sm">{label}</span>
      <span className="font-display font-700 text-brinjal">{value}</span>
    </div>
  );
}
