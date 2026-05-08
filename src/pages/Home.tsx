import { Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ArrowRight, CheckCircle, Calendar, Clock, Shield, Star, ChevronDown } from 'lucide-react';

export function Home() {
  const { dark } = useApp();

  const features = [
    {
      icon: CheckCircle,
      title: 'Canchas Disponibles',
      description: 'Más de 10 canchas deportivas de distintas disciplinas disponibles para reservar en tiempo real, con disponibilidad actualizada al instante.',
      color: 'green',
    },
    {
      icon: Calendar,
      title: 'Reserva Fácil',
      description: 'Selecciona tu cancha, escoge el horario y confirma tu reserva en menos de 2 minutos. Sin complicaciones, sin llamadas, sin filas.',
      color: 'blue',
    },
    {
      icon: Clock,
      title: 'Confirmación Inmediata',
      description: 'Recibe tu código de reserva al instante. Tu horario queda bloqueado de forma inmediata para que nadie más pueda tomarlo.',
      color: 'emerald',
    },
  ];

  const stats = [
    { value: '500+', label: 'Reservas realizadas' },
    { value: '4', label: 'Canchas disponibles' },
    { value: '98%', label: 'Satisfacción' },
    { value: '24/7', label: 'Disponibilidad' },
  ];

  const colorMap: Record<string, string> = {
    green: dark
      ? 'bg-green-500/10 text-green-400 border-green-500/20'
      : 'bg-green-50 text-green-600 border-green-200',
    blue: dark
      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      : 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: dark
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      : 'bg-emerald-50 text-emerald-600 border-emerald-200',
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${dark ? 'bg-gray-950' : 'bg-white'}`}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558453975-d6c57ab62b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
            alt="Cancha deportiva"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${dark ? 'bg-gray-950/85' : 'bg-gray-900/70'}`} />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/40 via-transparent to-blue-900/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-400/30 mb-6">
            <Star className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-sm text-white/90 font-medium">La plataforma #1 de reservas deportivas</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Reserva tu cancha{' '}
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              en segundos
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
            Encuentra la cancha perfecta, elige tu horario y juega. Simple, rápido y sin complicaciones.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/canchas"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg shadow-xl shadow-green-500/25 hover:shadow-green-500/40 hover:scale-105 transition-all duration-300"
            >
              Ver Canchas
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/mis-reservas"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Mis Reservas
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-white/50" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-12 border-b transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {stat.value}
                </div>
                <div className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 transition-colors ${dark ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
              ¿Por qué{' '}
              <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
                Canchas Sinteticas?
              </span>
            </h2>
            <p className={`text-lg max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              Todo lo que necesitas para reservar tu cancha deportiva favorita sin complicaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  dark
                    ? 'bg-gray-900 border-gray-800 hover:border-green-500/30 hover:shadow-green-500/10'
                    : 'bg-white border-gray-100 hover:border-green-200 hover:shadow-green-100'
                }`}
              >
                <div className={`inline-flex p-3 rounded-xl border mb-5 ${colorMap[feature.color]}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {feature.description}
                </p>
                {/* Decorative gradient line */}
                <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500 to-blue-600 p-10 sm:p-16 text-center shadow-2xl">
            <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            <Shield className="relative z-10 w-12 h-12 text-white/30 mx-auto mb-4" />
            <h2 className="relative z-10 text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              ¿Listo para jugar?
            </h2>
            <p className="relative z-10 text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Explora nuestras canchas disponibles y reserva la tuya en menos de 2 minutos.
            </p>
            <Link
              to="/canchas"
              className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-green-600 font-bold text-lg hover:bg-gray-50 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Ver todas las canchas
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
