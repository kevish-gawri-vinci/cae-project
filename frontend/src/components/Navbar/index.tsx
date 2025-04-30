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
import VolunteerNavbar from './Volunteer';

const NavBar = () => {
  const { authenticatedUser, clearUser } =
    useContext<UserContextType>(UserContext);
  const navigate = useNavigate();
  const role = authenticatedUser?.role;
  return (
    <AppBar
      position="sticky"
      sx={{ marginBottom: 2, padding: 1, width: '100%', display: 'grid' }}
    >
      <Toolbar>
        <Button onClick={() => navigate('/')} sx={{ padding: 0 }}>
          <img
            src={logo}
            alt="Logo"
            style={{ height: 120 }}
            data-testid="logo"
          />
        </Button>
        {authenticatedUser ? (
          role === 'manager' ? (
            <>
              <ManagerNavbar />
              <AuthenticatedUserButtons clearUser={clearUser} />
            </>
          ) : role === 'customer' ? (
            <>
              <CustomerNavbar firstname={authenticatedUser?.firstName || ''} />
              <AuthenticatedUserButtons
                isCustomer={true}
                clearUser={clearUser}
              />
            </>
          ) : role === 'producer' ? (
            <>
              <ProducerNavbar />
              <AuthenticatedUserButtons clearUser={clearUser} />
            </>
          ) : role === 'volunteer' ? (
            <>
              <VolunteerNavbar />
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
