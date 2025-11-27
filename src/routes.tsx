import ChatPage from './pages/ChatPage';
import ApplicationFormPage from './pages/ApplicationFormPage';
import DashboardPage from './pages/DashboardPage';
import HistoryPage from './pages/HistoryPage';
import ComparisonPage from './pages/ComparisonPage';
import CalculatorPage from './pages/CalculatorPage';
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
    name: 'Dashboard',
    path: '/dashboard',
    element: <DashboardPage />
  },
  {
    name: 'History',
    path: '/history',
    element: <HistoryPage />
  },
  {
    name: 'Compare',
    path: '/compare',
    element: <ComparisonPage />
  },
  {
    name: 'Calculator',
    path: '/calculator',
    element: <CalculatorPage />
  },
  {
    name: 'Application Form',
    path: '/application-form',
    element: <ApplicationFormPage />
  }
];

export default routes;