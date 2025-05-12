import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './components/App/index.tsx';
import HomePage from './components/Homepage/HomePage.tsx';
import RegisterPage from './components/pages/RegisterPage.tsx';
import LoginPage from './components/pages/LoginPage.tsx';
import ProfilePage from './components/pages/ProfilePage.tsx';
import '@fontsource/roboto/700.css';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import theme from './themes.ts';
import BookingPage from './components/pages/BookingPage.tsx';
import ProductPage from './components/pages/ProductPage.tsx';
import AddBatchPage from './components/pages/AddBatchPage.tsx';
import RegisterManagerPage from './components/pages/RegisterManagerPage.tsx';
import RegisterProducerPage from './components/pages/RegisterProducerPage.tsx';
import DashBoardPage from './components/pages/DashboardPage.tsx';
import { VolunteerPage } from './components/pages/VolunteerPage.tsx';
import ManagerBatchPage from './components/pages/ManagerBatchPage.tsx';
import ReceptionBatchPage from './components/pages/ReceptionBatch.tsx';
import { ReservatiosCustomerPage } from './components/pages/ReservationCustomerPage.tsx';
import { ProtectedRoute } from './utils/ProtectedRoute.tsx';
import NotificationPage from './components/pages/NotificationPage.tsx';
import FreeSalePage from './components/pages/FreeSalePage.tsx';
import ReservatiosManagerPage from './components/pages/ReservationManagerPage.tsx';
import ProductTypeManager from './components/pages/ProductTypeManager.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: <HomePage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute
            allowedRoles={['customer', 'manager', 'volunteer', 'producer']}
          >
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'booking',
        element: (
          <ProtectedRoute allowedRoles={['customer']}>
            <BookingPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'productPage',
        element: (
          <ProtectedRoute allowedRoles={['producer']}>
            <ProductPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'addBatch',
        element: (
          <ProtectedRoute allowedRoles={['producer']}>
            <AddBatchPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register/manager',
        element: (
          <ProtectedRoute allowedRoles={['manager']}>
            <RegisterManagerPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register/producer',
        element: (
          <ProtectedRoute allowedRoles={['manager']}>
            <RegisterProducerPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'volunteer',
        element: (
          <ProtectedRoute allowedRoles={['volunteer', 'manager']}>
            <VolunteerPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute allowedRoles={['manager']}>
            <DashBoardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'reservation/customer',
        element: (
          <ProtectedRoute allowedRoles={['customer']}>
            <ReservatiosCustomerPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'managerBatch',
        element: (
          <ProtectedRoute allowedRoles={['manager']}>
            <ManagerBatchPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'receptionBatch',
        element: (
          <ProtectedRoute allowedRoles={['manager', 'volunteer']}>
            <ReceptionBatchPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'vente-libre',
        element: (
          <ProtectedRoute allowedRoles={['manager', 'volunteer']}>
            <FreeSalePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'notification',
        element: (
          <ProtectedRoute allowedRoles={['producer']}>
            <NotificationPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'reservation/manager',
        element: (
          <ProtectedRoute allowedRoles={['manager', 'volunteer']}>
            <ReservatiosManagerPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register/productType',
        element: (
          <ProtectedRoute allowedRoles={['customer', 'manager', 'volunteer']}>
            <ProductTypeManager />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Global CSS reset from Material-UI */}
      {/* RouterProvider à ce niveau pour garantir un contexte de Router valide */}
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>,
);
