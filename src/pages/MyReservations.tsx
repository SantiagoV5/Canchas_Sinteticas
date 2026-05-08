import { useState } from 'react';
import { Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import {
  CalendarCheck,
  Calendar,
  Clock,
  DollarSign,
  Hash,
  X,
  Plus,
  AlertTriangle,
} from 'lucide-react';

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function MyReservations() {
  const { dark, reservations, cancelReservation } = useApp();
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);

  const handleCancel = (id: string) => {
    cancelReservation(id);
    setCancelConfirmId(null);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Navbar />

      {/* Header */}
      <section className={`py-12 border-b transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className={`text-3xl sm:text-4xl font-black ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                Mis{' '}
                <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
                  Reservas
                </span>
              </h1>
              <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                {reservations.length > 0
                  ? `Tienes ${reservations.length} reserva${reservations.length !== 1 ? 's' : ''} activa${reservations.length !== 1 ? 's' : ''}`
                  : 'No tienes reservas activas'}
              </p>
            </div>
            <Link
              to="/canchas"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold text-sm shadow-md hover:brightness-110 hover:scale-105 transition-all duration-200 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Nueva reserva
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="flex-1 py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {reservations.length === 0 ? (
            /* Empty State */
            <div className={`rounded-3xl border p-12 text-center transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                <CalendarCheck className={`w-10 h-10 ${dark ? 'text-gray-500' : 'text-gray-400'}`} />
              </div>
              <h2 className={`text-2xl font-bold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                No tienes reservas aún
              </h2>
              <p className={`mb-8 max-w-sm mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                Explora nuestras canchas y reserva tu horario favorito en segundos.
              </p>
              <Link
                to="/canchas"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold shadow-lg hover:shadow-green-500/30 hover:brightness-110 hover:scale-105 transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                Reservar ahora
              </Link>
            </div>
          ) : (
            /* Reservations List */
            <div className="space-y-4">
              {reservations.map(reservation => (
                <div
                  key={reservation.id}
                  className={`group rounded-2xl border overflow-hidden transition-all duration-300 ${
                    dark
                      ? 'bg-gray-900 border-gray-800 hover:border-green-500/30'
                      : 'bg-white border-gray-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Court Image */}
                    <div className="sm:w-32 h-32 sm:h-auto flex-shrink-0 overflow-hidden">
                      <img
                        src={reservation.courtImage}
                        alt={reservation.courtName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 p-5">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          {/* Reservation Code */}
                          <div className="flex items-center gap-1.5 mb-1">
                            <Hash className={`w-3.5 h-3.5 ${dark ? 'text-green-400' : 'text-green-600'}`} />
                            <span className={`text-sm font-bold tracking-wider ${dark ? 'text-green-400' : 'text-green-700'}`}>
                              {reservation.code}
                            </span>
                          </div>
                          <h3 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                            {reservation.courtName}
                          </h3>
                        </div>

                        {/* Cancel Button */}
                        {cancelConfirmId === reservation.id ? (
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-medium ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                              ¿Confirmar?
                            </span>
                            <button
                              onClick={() => handleCancel(reservation.id)}
                              className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-bold hover:bg-red-600 transition-colors"
                            >
                              Sí, cancelar
                            </button>
                            <button
                              onClick={() => setCancelConfirmId(null)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                dark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setCancelConfirmId(reservation.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 opacity-0 group-hover:opacity-100 ${
                              dark
                                ? 'bg-red-900/30 text-red-400 border border-red-800/50 hover:bg-red-500 hover:text-white hover:border-red-500'
                                : 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-500 hover:text-white hover:border-red-500'
                            }`}
                          >
                            <X className="w-3.5 h-3.5" />
                            Cancelar
                          </button>
                        )}
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {[
                          { icon: Calendar, label: 'Fecha', value: formatDate(reservation.date) },
                          { icon: Clock, label: 'Hora', value: reservation.time },
                          { icon: DollarSign, label: 'Precio', value: `$${reservation.price}/hr` },
                        ].map(item => (
                          <div key={item.label} className={`flex items-center gap-2 text-sm`}>
                            <item.icon className={`w-4 h-4 flex-shrink-0 ${dark ? 'text-blue-400' : 'text-blue-500'}`} />
                            <div>
                              <span className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{item.label}</span>
                              <p className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{item.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom status bar */}
                  <div className={`h-1 bg-gradient-to-r from-green-500 to-blue-500 opacity-60 group-hover:opacity-100 transition-opacity`} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
