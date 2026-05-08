import { Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Zap, Instagram, Twitter, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  const { dark } = useApp();

  return (
    <footer className={`mt-auto border-t transition-colors duration-300 ${dark ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                Canchas Sinteticas
              </span>
            </Link>
            <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              La plataforma más fácil y rápida para reservar canchas deportivas en tu ciudad.
            </p>
            <div className="flex gap-3 mt-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    dark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white' : 'bg-gray-200 text-gray-500 hover:bg-gray-300 hover:text-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className={`font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/canchas', label: 'Nuestras Canchas' },
                { to: '/mis-reservas', label: 'Mis Reservas' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-sm transition-colors ${
                      dark ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-green-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
              Contacto
            </h4>
            <ul className="space-y-3">
              {[
                { icon: MapPin, text: 'Av. Principal 123, Ciudad' },
                { icon: Phone, text: '+1 (555) 123-4567' },
                { icon: Mail, text: 'info@canchas_sinteticas.com' },
              ].map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${dark ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mt-10 pt-6 border-t text-center ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
          <p className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            © 2026 Canchas Sinteticas. Todos los derechos reservados. Hecho con ❤️ para deportistas.
          </p>
        </div>
      </div>
    </footer>
  );
}
