import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';

import { AppBar, Toolbar, Button } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import logo from '../../assets/images/logo.png';
import AnonymousNavBar from './anonymous';
import ManagerNavbar from './manager';
import CustomerNavbar from './customer';
import ProducerNavbar from './producer';
import AuthenticatedUserButtons from './AuthenticatedUserButtons';

const NavBar = () => {
  const { authenticatedUser, clearUser } =
    useContext<UserContextType>(UserContext);
  const navigate = useNavigate();
  const role = authenticatedUser?.role;
  console.log('jahja ', role);
  return (
    <AppBar
      position="sticky"
      sx={{ marginBottom: 2, padding: 1, width: '100%', display: 'grid' }}
    >
      <Toolbar>
        <Button onClick={() => navigate('/')} sx={{ padding: 0 }}>
          <img src={logo} alt="Logo" style={{ height: 200 }} />
        </Button>
        {/* <Button
          size="large"
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ fontSize: '1.25rem' }}
        >
          Accueil
        </Button> */}
        {/* <Button color="inherit" onClick={() => navigate('/productPage')}>
          Produits
        </Button>
        <Button color="inherit" onClick={() => navigate('/productPageById')}>
          puoductById
        </Button> */}
        {authenticatedUser ? (
          role === 'manager' ? (
            <>
              <ManagerNavbar />
              <AuthenticatedUserButtons clearUser={clearUser} />
            </>
          ) : role === 'customer' ? (
            <>
              <CustomerNavbar firstname={authenticatedUser?.firstName || ''} />
              <AuthenticatedUserButtons clearUser={clearUser} />
            </>
          ) : role === 'producer' ? (
            <>
              <ProducerNavbar />
              <AuthenticatedUserButtons clearUser={clearUser} />
            </>
          ) : null
        ) : (
          <AnonymousNavBar />
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
