export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  NOT_FOUND: '/404',
  SETTINGS: '/settings',
  PROFILE: '/profile',
  EXPLORE: '/explore',
  MY_ACTIVITIES: '/my-activities',
  CREATE_ACTIVITY: '/create-activity',
  NOTIFICATIONS: '/notifications',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
