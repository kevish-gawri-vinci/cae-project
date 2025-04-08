import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './components/App/index.tsx';
import HomePage from './components/Homepage/HomePage.tsx';
import RegisterPage from './components/pages/RegisterPage.tsx';
import LoginPage from './components/pages/LoginPage.tsx';
import ProfilePage from './components/ProfilePage/ProfilePage.tsx';
import '@fontsource/roboto/700.css';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import theme from './themes.ts';
import BookingPage from './components/pages/BookingPage.tsx';
import ProductPage from './components/ProductorPage/ProductPage.tsx';
import AddBatchPage from './components/AddBatchPage/AddBatchPage.tsx';
import ProductById from './components/ProductById/ProductById.tsx';
import RegisterManagerPage from './components/pages/RegisterManagerPage.tsx';
import RegisterProducerPage from './components/pages/RegisterProducerPage.tsx';
import DashBoardPage from './components/pages/DashBoardPage.tsx';
import { VolunteerPage } from './components/pages/VolunteerPage.tsx';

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
        path: 'productPageById',
        element: <ProductById />,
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
