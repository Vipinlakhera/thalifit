import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../api/axios';
import Navbar from '../components/Navbar';

export default function Progress() {
  const [history, setHistory] = useState([]);
  const [days, setDays] = useState(7);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/logs/history', { params: { days } })
      .then((res) => setHistory(res.data.history))
      .catch((err) => setError(err.response?.data?.message || 'History load nahi hui'));
  }, [days]);

  const avgScore = history.length
    ? Math.round(history.reduce((s, h) => s + h.avgPlateScore, 0) / history.length)
    : 0;

  return (
    <div className="min-h-screen thali-plate">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-display font-800 text-2xl text-brinjal">Progress</h1>
          <select value={days} onChange={(e) => setDays(parseInt(e.target.value, 10))} className="px-3 py-2 rounded-lg border border-kansa/30 bg-white text-sm">
            <option value={7}>Last 7 din</option>
            <option value={14}>Last 14 din</option>
            <option value={30}>Last 30 din</option>
          </select>
        </div>
        <p className="text-brinjal/60 text-sm mb-6">Calories aur plate balance ka trend, taaki pata chale aapki thali kitni consistent hai.</p>

        {error && <p className="text-tamarind text-sm">{error}</p>}

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-brinjal text-cream rounded-2xl p-5">
            <p className="text-xs text-cream/60">Average Plate Score</p>
            <p className="font-display font-800 text-3xl text-turmeric">{avgScore}</p>
          </div>
          <div className="bg-white/70 backdrop-blur rounded-2xl p-5 border border-turmeric/20">
            <p className="text-xs text-brinjal/60">Din Logged</p>
            <p className="font-display font-800 text-3xl text-brinjal">{history.length}</p>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur rounded-2xl shadow p-6 border border-turmeric/20 h-96">
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8D4A8" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#4A2545' }} />
                <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#4A2545' }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 12, fill: '#4A2545' }} />
                <Tooltip contentStyle={{ borderRadius: 8, borderColor: '#E3A008' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="calories" name="Calories" stroke="#D97706" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" dataKey="avgPlateScore" name="Plate Score" stroke="#5B7B3B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-brinjal/50 text-sm">Abhi tak data nahi hai. Meals log karna shuru karein.</p>
          )}
        </div>
      </div>
    </div>
  );
}
