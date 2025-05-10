import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContext';
import ManagerNavbar from './manager';
import ProducerNavbar from './producer';
import VolunteerNavbar from './Volunteer';

const NavBar = () => {
  const { authenticatedUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    clearUser();
    navigate('/');
  };

  const handleProfile = () => {
    navigate('/profile');
    handleClose();
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Ma Coopérative
        </Typography>

        {authenticatedUser && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {authenticatedUser.role === 'manager' && <ManagerNavbar />}
            {authenticatedUser.role === 'producer' && <ProducerNavbar />}
            {authenticatedUser.role === 'volunteer' && <VolunteerNavbar />}

            <Button
              onClick={handleMenuClick}
              color="inherit"
              startIcon={
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: theme.palette.secondary.main,
                  }}
                >
                  {authenticatedUser.firstName.charAt(0)}
                </Avatar>
              }
              sx={{ textTransform: 'none' }}
            >
              {authenticatedUser.firstName}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleProfile}>Mon profil</MenuItem>
              <MenuItem onClick={handleLogout}>Se déconnecter</MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
