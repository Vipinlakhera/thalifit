import React from 'react';

const CATEGORY_META = {
  anaj: { label: 'Anaj', color: '#E3A008' },
  dal_protein: { label: 'Dal/Protein', color: '#7A2E2E' },
  sabzi: { label: 'Sabzi', color: '#5B7B3B' },
  salad_raita: { label: 'Salad/Raita', color: '#8C7A5E' },
};

/**
 * Renders a plate-shaped ring chart from category calorie totals.
 * score: 0-100 plate balance score, shown in the center like a katori.
 */
export default function PlateBalanceRing({ categoryCalories = {}, score = 0, size = 200 }) {
  const total = Object.values(categoryCalories).reduce((a, b) => a + b, 0) || 1;
  const radius = size / 2 - 14;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = Object.entries(CATEGORY_META).map(([key, meta]) => {
    const value = categoryCalories[key] || 0;
    const fraction = value / total;
    const dash = fraction * circumference;
    const seg = { key, meta, dash, offset };
    offset += dash;
    return seg;
  });

  const scoreColor = score >= 75 ? '#5B7B3B' : score >= 50 ? '#E3A008' : '#7A2E2E';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#EFE3C4" strokeWidth="18" />
        {segments.map((seg) =>
          seg.dash > 0 ? (
            <circle
              key={seg.key}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={seg.meta.color}
              strokeWidth="18"
              strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
              strokeDashoffset={-seg.offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              strokeLinecap="butt"
            />
          ) : null
        )}
        <circle cx={cx} cy={cy} r={radius - 26} fill="#FBF3E4" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="28" fontWeight="800" fill={scoreColor} fontFamily="Poppins, sans-serif">
          {score}
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" fontSize="11" fill="#4A2545" fontFamily="Inter, sans-serif">
          Plate Score
        </text>
      </svg>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3">
        {Object.entries(CATEGORY_META).map(([key, meta]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs text-brinjal/80">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: meta.color }}></span>
            {meta.label}
          </div>
        ))}
      </div>
    </div>
  );
}
