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
import { ReservationPage } from './components/pages/ReservationPage.tsx';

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
        element: <ProfilePage />,
      },
      {
        path: 'booking',
        element: <BookingPage />,
      },
      {
        path: 'productPage',
        element: <ProductPage />,
      },
      {
        path: 'addBatch',
        element: <AddBatchPage />,
      },
      {
        path: 'register/manager',
        element: <RegisterManagerPage />,
      },
      {
        path: 'register/producer',
        element: <RegisterProducerPage />,
      },
      {
        path: 'volunteer',
        element: <VolunteerPage />,
      },
      {
        path: 'dashboard',
        element: <DashBoardPage />,
      },
      {
        path: 'reservation',
        element: <ReservationPage />,
      },
      {
        path: 'managerBatch',
        element: <ManagerBatchPage />,
      },
      {
        path: 'receptionBatch',
        element: <ReceptionBatchPage />,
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
