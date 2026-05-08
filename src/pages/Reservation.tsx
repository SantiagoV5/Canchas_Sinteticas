import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { User, Phone, CalendarDays, Clock, ChevronLeft, AlertCircle } from 'lucide-react';

// Generate time slots 06:00 to 22:00
const ALL_SLOTS = Array.from({ length: 17 }, (_, i) => {
  const hour = i + 6;
  return `${String(hour).padStart(2, '0')}:00`;
});

// Randomly pre-occupied slots (seeded by court id for consistency)
const OCCUPIED: Record<string, string[]> = {
  'cancha-1': ['08:00', '09:00', '14:00', '15:00', '19:00'],
  'cancha-2': ['07:00', '10:00', '11:00', '17:00', '20:00'],
  'cancha-3': ['06:00', '12:00', '13:00', '18:00', '21:00'],
  'cancha-4': ['09:00', '10:00', '16:00', '17:00', '22:00'],
};

function generateCode() {
  return 'RES-' + Math.floor(1000 + Math.random() * 9000);
}

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function Reservation() {
  const { courtId } = useParams<{ courtId: string }>();
  const { dark, courts, addReservation } = useApp();
  const navigate = useNavigate();

  const court = courts.find(c => c.id === courtId);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!court) {
    return (
      <div className={`min-h-screen flex flex-col ${dark ? 'bg-gray-950' : 'bg-white'}`}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className={dark ? 'text-white' : 'text-gray-900'}>Cancha no encontrada.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const occupiedSlots = OCCUPIED[court.id] || [];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'El nombre es requerido';
    if (!phone.trim()) e.phone = 'El teléfono es requerido';
    if (!date) e.date = 'La fecha es requerida';
    if (!selectedTime) e.time = 'Selecciona una hora';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const reservation = {
      id: crypto.randomUUID(),
      code: generateCode(),
      courtId: court.id,
      courtName: court.name,
      courtImage: court.image,
      date,
      time: selectedTime,
      price: court.price,
      name,
      phone,
    };

    addReservation(reservation);
    navigate('/confirmacion', { state: { reservation } });
  };

  const today = new Date().toISOString().split('T')[0];

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-green-400/50 ${
    dark
      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-green-500'
      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-green-500'
  }`;

  const labelClass = `block text-sm font-semibold mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Navbar />

      {/* Header */}
      <section className={`py-10 border-b ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className={`flex items-center gap-2 text-sm mb-4 transition-colors ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <ChevronLeft className="w-4 h-4" />
            Volver a canchas
          </button>
          <h1 className={`text-3xl sm:text-4xl font-black ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
            Reservar —{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              {court.name}
            </span>
          </h1>
          <p className={`mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Completa el formulario para confirmar tu reserva
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form — Left */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Info Card */}
              <div className={`rounded-2xl border p-6 transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
                <h2 className={`text-lg font-bold mb-5 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Información personal
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>
                      <span className="flex items-center gap-1.5 mb-1.5">
                        <User className="w-3.5 h-3.5" />
                        Nombre completo
                      </span>
                    </label>
                    <input
                      type="text"
                      placeholder="Juan Pérez"
                      value={name}
                      onChange={e => { setName(e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>
                      <span className="flex items-center gap-1.5 mb-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        Teléfono
                      </span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={e => { setPhone(e.target.value); setErrors(prev => ({ ...prev, phone: '' })); }}
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Date & Time Card */}
              <div className={`rounded-2xl border p-6 transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
                <h2 className={`text-lg font-bold mb-5 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Fecha y hora
                </h2>

                {/* Date Picker */}
                <div className="mb-6">
                  <label className={labelClass}>
                    <span className="flex items-center gap-1.5 mb-1.5">
                      <CalendarDays className="w-3.5 h-3.5" />
                      Fecha
                    </span>
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={e => { setDate(e.target.value); setErrors(prev => ({ ...prev, date: '' })); }}
                    className={inputClass}
                    style={{ colorScheme: dark ? 'dark' : 'light' }}
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.date}
                    </p>
                  )}
                </div>

                {/* Time Slots */}
                <div>
                  <label className={`${labelClass} flex items-center gap-1.5 mb-3`}>
                    <Clock className="w-3.5 h-3.5" />
                    Selecciona una hora
                  </label>

                  {/* Legend */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Disponible</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Ocupado</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      <span className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Seleccionado</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                    {ALL_SLOTS.map(slot => {
                      const isOccupied = occupiedSlots.includes(slot);
                      const isSelected = selectedTime === slot;

                      return (
                        <button
                          key={slot}
                          disabled={isOccupied}
                          onClick={() => {
                            if (!isOccupied) {
                              setSelectedTime(slot);
                              setErrors(prev => ({ ...prev, time: '' }));
                            }
                          }}
                          className={`py-2.5 px-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                            isOccupied
                              ? dark
                                ? 'bg-red-900/30 text-red-400 border border-red-800/50 cursor-not-allowed'
                                : 'bg-red-50 text-red-400 border border-red-200 cursor-not-allowed'
                              : isSelected
                              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md shadow-blue-400/30 scale-105'
                              : dark
                              ? 'bg-green-900/30 text-green-400 border border-green-800/50 hover:bg-green-500 hover:text-white hover:border-green-500'
                              : 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-500 hover:text-white hover:border-green-500'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.time && (
                    <p className="mt-2 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.time}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Summary — Right */}
            <div className="lg:col-span-1">
              <div className={`sticky top-24 rounded-2xl border overflow-hidden transition-colors ${dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'} shadow-lg`}>
                {/* Court image */}
                <div className="relative h-44 overflow-hidden">
                  <img src={court.image} alt={court.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-white font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {court.name}
                  </span>
                </div>

                {/* Summary Details */}
                <div className="p-6">
                  <h3 className={`text-base font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                    Resumen de reserva
                  </h3>

                  <div className="space-y-3 mb-6">
                    {[
                      { label: 'Cancha', value: court.name },
                      { label: 'Deporte', value: court.sport },
                      { label: 'Fecha', value: date ? formatDate(date) : '—' },
                      { label: 'Hora', value: selectedTime || '—' },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between items-center">
                        <span className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{row.label}</span>
                        <span className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{row.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className={`border-t pt-4 mb-6 ${dark ? 'border-gray-800' : 'border-gray-100'}`}>
                    <div className="flex justify-between items-center">
                      <span className={`font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'}`}>Total</span>
                      <span className="text-2xl font-black bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        ${court.price}
                      </span>
                    </div>
                    <p className={`text-xs mt-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Por 1 hora de uso</p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-base shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:brightness-110 hover:scale-[1.02] transition-all duration-200"
                  >
                    Confirmar reserva
                  </button>

                  <p className={`text-xs text-center mt-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                    Puedes cancelar hasta 2 horas antes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
