import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/plan', label: 'Aaj ki Thali' },
    { to: '/log', label: 'Meal Log' },
    { to: '/progress', label: 'Progress' },
    { to: '/profile', label: 'Profile' },
  ];

  if (!user) return null;

  return (
    <nav className="bg-brinjal text-cream px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-lg">
      <Link to="/dashboard" className="font-display font-800 text-xl tracking-tight flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-turmeric inline-block"></span>
        ThaliFit
      </Link>
      <div className="hidden md:flex items-center gap-6 font-body text-sm">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`transition-colors hover:text-turmeric ${
              location.pathname === l.to ? 'text-turmeric font-semibold' : 'text-cream/80'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline text-sm text-cream/70">Namaste, {user.name.split(' ')[0]}</span>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="bg-tamarind hover:bg-tamarind/80 text-cream px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
