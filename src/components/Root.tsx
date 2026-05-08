import { Outlet } from 'react-router';
import { useApp } from '../context/AppContext';

export function Root() {
  const { dark } = useApp();

  return (
    <div className={dark ? 'dark' : ''}>
      <Outlet />
    </div>
  );
}
