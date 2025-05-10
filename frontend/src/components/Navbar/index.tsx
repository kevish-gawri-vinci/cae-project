import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { useState } from 'react';

import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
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
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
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
              <Button
                onClick={handleClick}
                color="inherit"
                sx={{ textTransform: 'none', fontSize: '1rem', mr: 2 }}
                startIcon={
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: theme.palette.secondary.main,
                    }}
                  >
                    {authenticatedUser.firstName.charAt(0)}
                  </Avatar>
                }
              >
                {authenticatedUser.firstName}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem
                  onClick={() => {
                    handleClose();
                    navigate('/profile');
                  }}
                >
                  Mon profil
                </MenuItem>
                {authenticatedUser.role === 'customer' && (
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      navigate('/reservation');
                    }}
                  >
                    Mes réservations
                  </MenuItem>
                )}
                <MenuItem
                  onClick={() => {
                    handleClose();
                    clearUser();
                    navigate('/');
                  }}
                >
                  Se déconnecter
                </MenuItem>
              </Menu>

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
