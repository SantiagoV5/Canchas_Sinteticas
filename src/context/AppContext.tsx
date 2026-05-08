import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Court {
  id: string;
  name: string;
  sport: string;
  price: number;
  image: string;
  description: string;
}

export interface Reservation {
  id: string;
  code: string;
  courtId: string;
  courtName: string;
  courtImage: string;
  date: string;
  time: string;
  price: number;
  name: string;
  phone: string;
}

interface AppContextType {
  dark: boolean;
  toggleDark: () => void;
  reservations: Reservation[];
  addReservation: (r: Reservation) => void;
  cancelReservation: (id: string) => void;
  courts: Court[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const courts: Court[] = [
  {
    id: 'cancha-1',
    name: 'Cancha de Tenis',
    sport: 'Tenis',
    price: 15,
    image: 'https://images.unsplash.com/photo-1761927055601-7ad2decee719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Cancha de tenis profesional con superficie de polvo de ladrillo, iluminación LED y graderías.',
  },
  {
    id: 'cancha-2',
    name: 'Cancha de Basketball',
    sport: 'Basketball',
    price: 20,
    image: 'https://images.unsplash.com/photo-1768349027552-0b2b52b68c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Cancha de basketball indoor con parquet de madera, tableros regulamentarios y sistema de audio.',
  },
  {
    id: 'cancha-3',
    name: 'Cancha de Fútbol',
    sport: 'Fútbol',
    price: 30,
    image: 'https://images.unsplash.com/photo-1545255678-30015d3842b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Cancha de fútbol 5 con césped sintético de última generación, camerinos y estacionamiento.',
  },
  {
    id: 'cancha-4',
    name: 'Cancha de Pádel',
    sport: 'Pádel',
    price: 25,
    image: 'https://images.unsplash.com/photo-1722247523687-92ba2405608c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Cancha de pádel cubierta con cristal panorámico, superficie premium y sistemas de ventilación.',
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('reservations');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [reservations]);

  const toggleDark = () => setDark(prev => !prev);

  const addReservation = (r: Reservation) => {
    setReservations(prev => [r, ...prev]);
  };

  const cancelReservation = (id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  };

  return (
    <AppContext.Provider value={{ dark, toggleDark, reservations, addReservation, cancelReservation, courts }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
