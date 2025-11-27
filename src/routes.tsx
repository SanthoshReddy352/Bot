import ChatPage from './pages/ChatPage';
import ApplicationFormPage from './pages/ApplicationFormPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Chat',
    path: '/',
    element: <ChatPage />
  },
  {
    name: 'Application Form',
    path: '/application-form',
    element: <ApplicationFormPage />
  }
];

export default routes;