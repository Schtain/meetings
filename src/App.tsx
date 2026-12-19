import { Outlet } from 'react-router-dom';
import './App.css';
import { AppNavBar } from './components/AppBar/AppBar';
import { TOOLBAR_ITEMS } from './components/constants';
import { AppStyledLayout } from '@/AppStyled';

function App() {
  return (
    <AppStyledLayout>
      <AppNavBar items={TOOLBAR_ITEMS} />
      <Outlet />
    </AppStyledLayout>
  );
}

export default App;
