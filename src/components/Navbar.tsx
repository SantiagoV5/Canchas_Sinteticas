import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Menu, X, CalendarCheck, Zap } from 'lucide-react';

export function Navbar() {
  const { dark, toggleDark, reservations } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/canchas', label: 'Canchas' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${dark ? 'bg-gray-950 border-gray-800' : 'bg-white/95 border-gray-100'} backdrop-blur-sm shadow-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center shadow-md group-hover:shadow-green-400/30 transition-shadow duration-300">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
              Canchas Sinteticas
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 relative ${
                  isActive(link.to)
                    ? 'text-green-500'
                    : dark
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                dark
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={dark ? 'Modo claro' : 'Modo oscuro'}
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mis Reservas Button */}
            <Link
              to="/mis-reservas"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white text-sm font-semibold shadow-md hover:shadow-green-400/30 hover:scale-105 transition-all duration-200"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Mis Reservas</span>
              {reservations.length > 0 && (
                <span className="bg-white/20 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                  {reservations.length}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                dark ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className={`md:hidden py-4 border-t ${dark ? 'border-gray-800' : 'border-gray-100'}`}>
            <div className="flex flex-col gap-3">
              {links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-gradient-to-r from-green-500/10 to-blue-500/10 text-green-500'
                      : dark
                      ? 'text-gray-300 hover:bg-gray-800'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/mis-reservas"
                onClick={() => setMenuOpen(false)}
                className="mx-4 flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white text-sm font-semibold"
              >
                <CalendarCheck className="w-4 h-4" />
                Mis Reservas
                {reservations.length > 0 && (
                  <span className="bg-white/20 text-white text-xs rounded-full px-1.5 py-0.5">
                    {reservations.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
