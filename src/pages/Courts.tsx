import { Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Clock, DollarSign, ChevronRight, Dumbbell } from 'lucide-react';

export function Courts() {
  const { dark, courts } = useApp();

  const sportColors: Record<string, string> = {
    Tenis: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
    Basketball: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    'Fútbol': 'bg-green-500/10 text-green-600 dark:text-green-400',
    'Pádel': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${dark ? 'bg-gray-950' : 'bg-white'}`}>
      <Navbar />

      {/* Header */}
      <section className={`py-16 sm:py-20 transition-colors ${dark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 ${
            dark ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-green-50 border-green-200 text-green-600'
          }`}>
            <Dumbbell className="w-3.5 h-3.5" />
            <span className="text-sm font-medium">Instalaciones de primer nivel</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-black mb-4 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
            Nuestras{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              Canchas
            </span>
          </h1>
          <p className={`text-lg max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Elige tu deporte favorito y reserva en segundos. Disponibilidad en tiempo real.
          </p>
        </div>
      </section>

      {/* Courts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courts.map(court => (
              <div
                key={court.id}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                  dark
                    ? 'bg-gray-900 border-gray-800 hover:border-green-500/40 hover:shadow-green-500/10'
                    : 'bg-white border-gray-100 hover:border-green-200 hover:shadow-green-100'
                }`}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={court.image}
                    alt={court.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {/* Sport Badge */}
                  <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm bg-white/90 text-gray-800`}>
                    {court.sport}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className={`text-lg font-bold mb-1 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {court.name}
                  </h3>

                  <p className={`text-sm leading-relaxed mb-4 line-clamp-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {court.description}
                  </p>

                  {/* Price & Hours */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1.5">
                      <DollarSign className={`w-4 h-4 ${dark ? 'text-green-400' : 'text-green-600'}`} />
                      <span className={`text-xl font-black ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                        ${court.price}
                      </span>
                      <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-400'}`}>/hora</span>
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>6am – 10pm</span>
                    </div>
                  </div>

                  {/* Book Button */}
                  <Link
                    to={`/reservar/${court.id}`}
                    className="group/btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25 hover:brightness-110"
                  >
                    Reservar
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
