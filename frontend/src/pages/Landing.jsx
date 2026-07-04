import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen thali-plate flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between">
        <span className="font-display font-800 text-xl text-brinjal flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-turmeric inline-block"></span>
          ThaliFit
        </span>
        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 text-brinjal font-medium hover:text-saffron">Login</Link>
          <Link to="/register" className="px-4 py-2 bg-saffron text-white rounded-lg font-medium hover:bg-turmeric transition-colors">Get Started</Link>
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-saffron font-semibold text-sm tracking-wide uppercase mb-3">Indian thali, modern balance</p>
          <h1 className="font-display font-800 text-4xl sm:text-5xl text-brinjal leading-tight mb-6">
            Calories nahi, apni <span className="text-saffron">thali ka balance</span> ginein.
          </h1>
          <p className="text-brinjal/70 text-lg max-w-2xl mx-auto mb-8">
            ThaliFit generic calorie counter nahi hai. Yeh anaj, dal, sabzi aur salad ke traditional thali ratio
            par based ek Plate Balance Score deta hai — real Indian foods, real thali structure ke saath.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="bg-saffron hover:bg-turmeric text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Apni Thali Shuru Karein
            </Link>
            <Link to="/login" className="border border-brinjal/20 text-brinjal font-semibold px-6 py-3 rounded-lg hover:bg-white/50 transition-colors">
              Login
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mt-16 text-left">
            <FeatureCard title="Plate Balance Score" desc="Har meal ka score 0-100, ideal thali ratio (25/25/35/15) ke against." hex="#E3A008" />
            <FeatureCard title="Auto Thali Plan" desc="Aapki calorie target ke hisaab se roz ka North/South/East/West thali plan." hex="#5B7B3B" />
            <FeatureCard title="Real Indian Foods" desc="Dal tadka se dosa tak — 30+ real regional dishes ka nutrition data." hex="#7A2E2E" />
          </div>
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ title, desc, hex }) {
  return (
    <div className="bg-white/70 backdrop-blur rounded-xl p-5 border border-turmeric/20">
      <div className="w-8 h-8 rounded-full mb-3" style={{ backgroundColor: hex }}></div>
      <h3 className="font-display font-700 text-brinjal mb-1">{title}</h3>
      <p className="text-brinjal/60 text-sm">{desc}</p>
    </div>
  );
}
