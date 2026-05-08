import { useLocation, useNavigate, Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CheckCircle, Home, CalendarCheck, Calendar, Clock, DollarSign, Hash } from 'lucide-react';
import { Reservation } from '../context/AppContext';

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function Confirmation() {
  const { dark } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const reservation: Reservation | undefined = location.state?.reservation;

  if (!reservation) {
    navigate('/');
    return null;
  }

  const details = [
    { icon: Hash, label: 'Código de reserva', value: reservation.code, highlight: true },
    { icon: Calendar, label: 'Cancha', value: reservation.courtName },
    { icon: Calendar, label: 'Fecha', value: formatDate(reservation.date) },
    { icon: Clock, label: 'Hora', value: reservation.time },
    { icon: DollarSign, label: 'Precio', value: `$${reservation.price} / hora` },
  ];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-lg">
          {/* Success Card */}
          <div className={`rounded-3xl border overflow-hidden shadow-2xl transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
            {/* Top gradient bar */}
            <div className="h-2 bg-gradient-to-r from-green-500 to-blue-500" />

            <div className="p-8 sm:p-10 text-center">
              {/* Icon */}
              <div className="relative inline-flex mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-xl shadow-green-500/30">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
                {/* Pulse rings */}
                <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping" />
              </div>

              <h1 className={`text-3xl sm:text-4xl font-black mb-2 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                ¡Reserva confirmada!
              </h1>
              <p className={`text-base mb-8 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                Tu cancha está asegurada. ¡Nos vemos en la cancha!
              </p>

              {/* Code Badge */}
              <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl mb-8 border-2 ${
                dark ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200'
              }`}>
                <Hash className={`w-5 h-5 ${dark ? 'text-green-400' : 'text-green-600'}`} />
                <div className="text-left">
                  <p className={`text-xs font-medium ${dark ? 'text-green-400/70' : 'text-green-600/70'}`}>Código de reserva</p>
                  <p className={`text-2xl font-black tracking-widest ${dark ? 'text-green-400' : 'text-green-700'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {reservation.code}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className={`rounded-2xl border p-5 mb-8 text-left space-y-3 ${dark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
                {details.slice(1).map(detail => (
                  <div key={detail.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <detail.icon className={`w-4 h-4 ${dark ? 'text-blue-400' : 'text-blue-500'}`} />
                      <span className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{detail.label}</span>
                    </div>
                    <span className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{detail.value}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/mis-reservas"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-sm shadow-lg hover:shadow-green-500/30 hover:brightness-110 hover:scale-[1.02] transition-all duration-200"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Ver mis reservas
                </Link>
                <Link
                  to="/"
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border-2 font-bold text-sm transition-all duration-200 ${
                    dark
                      ? 'border-gray-700 text-gray-300 hover:bg-gray-800 hover:border-gray-600'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  Volver al inicio
                </Link>
              </div>
            </div>
          </div>

          {/* Tip */}
          <p className={`text-center text-sm mt-6 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            💡 Guarda tu código de reserva para futuras referencias.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
