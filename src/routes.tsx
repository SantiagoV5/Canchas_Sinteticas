import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Home } from './pages/Home';
import { Courts } from './pages/Courts';
import { Reservation } from './pages/Reservation';
import { Confirmation } from './pages/Confirmation';
import { MyReservations } from './pages/MyReservations';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'canchas', Component: Courts },
      { path: 'reservar/:courtId', Component: Reservation },
      { path: 'confirmacion', Component: Confirmation },
      { path: 'mis-reservas', Component: MyReservations },
    ],
  },
]);
