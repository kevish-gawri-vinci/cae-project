import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';

import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  Avatar,
} from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import logo from '../../assets/images/logo.png';
import AnonymousNavBar from './anonymous';
import ManagerNavbar from './manager';
import CustomerNavbar from './customer';
import ProducerNavbar from './producer';
import AuthenticatedUserButtons from './AuthenticatedUserButtons';
import VolunteerNavbar from './Volunteer';
import theme from '../../themes';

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
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button
            onClick={() => navigate('/')}
            sx={{
              padding: 0,
              '&:hover': { backgroundColor: 'transparent' },
            }}
          >
            <img
              src={logo}
              alt="Logo"
              style={{ height: 120 }}
              data-testid="logo"
            />
          </Button>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {authenticatedUser ? (
            <>
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: theme.palette.secondary.main,
                    mr: 1,
                  }}
                >
                  {authenticatedUser.firstName.charAt(0)}
                </Avatar>
                <Typography variant="subtitle1" color="inherit">
                  {authenticatedUser.firstName}
                </Typography>
              </Box>

              {role === 'manager' && <ManagerNavbar />}
              {role === 'customer' && <CustomerNavbar />}
              {role === 'producer' && <ProducerNavbar />}
              {role === 'volunteer' && <VolunteerNavbar />}

              <AuthenticatedUserButtons
                isCustomer={role === 'customer'}
                clearUser={clearUser}
              />
            </>
          ) : (
            <AnonymousNavBar />
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
