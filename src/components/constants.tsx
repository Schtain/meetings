import LocationPinIcon from '@mui/icons-material/LocationPin';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { ROUTES } from '../providers/router-provider/routes';
import type { NavItem } from './types';

export const TOOLBAR_ITEMS: NavItem[] = [
  { icon: <LocationPinIcon />, title: 'Explore', path: ROUTES.EXPLORE },
  {
    icon: <CalendarMonthIcon />,
    title: 'My activities',
    path: ROUTES.MY_ACTIVITIES,
    protected: true,
  },
  {
    icon: <AddCircleIcon />,
    title: 'Create activity',
    path: ROUTES.CREATE_ACTIVITY,
    protected: true,
  },
  {
    icon: <NotificationsIcon />,
    title: 'Notifications',
    path: ROUTES.NOTIFICATIONS,
    protected: true,
  },
];

export const DEFAULT_POSITION: [number, number] = [53.9006, 27.559];
