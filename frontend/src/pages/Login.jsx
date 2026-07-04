import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen thali-plate flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur rounded-2xl shadow-xl p-8 border border-turmeric/20">
        <div className="text-center mb-8">
          <span className="w-4 h-4 rounded-full bg-turmeric inline-block mb-2"></span>
          <h1 className="font-display font-800 text-3xl text-brinjal">ThaliFit</h1>
          <p className="text-brinjal/60 text-sm mt-1">Apni thali ka balance jaaniye</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brinjal mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-kansa/30 focus:outline-none focus:ring-2 focus:ring-turmeric bg-white"
              placeholder="aap@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brinjal mb-1">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-kansa/30 focus:outline-none focus:ring-2 focus:ring-turmeric bg-white"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-tamarind text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-saffron hover:bg-turmeric text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-brinjal/70 mt-6">
          Naya account? <Link to="/register" className="text-saffron font-semibold hover:underline">Register karein</Link>
        </p>
      </div>
    </div>
  );
}
