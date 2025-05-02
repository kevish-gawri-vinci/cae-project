import { useContext, useState } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Person2 } from '@mui/icons-material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';

const AuthenticatedUserButtons = ({ clearUser }: { clearUser: () => void }) => {
  const { authenticatedUser } =
      useContext<UserContextType>(UserContext);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        color="inherit"
        onClick={handleClick}
        sx={{ fontSize: '1.25rem' }}
        data-testid="profile-menu-button"
      >
        <Person2 sx={{ color: 'green' }} fontSize="large" />
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem
          data-testid="go-to-profile"
          onClick={() => {
            handleClose();
            navigate('/profile');
          }}
          sx={{
            fontSize: '1.15rem',
          }}
        >
          Mon profil
        </MenuItem>
        {authenticatedUser?.role === 'customer' && (
          <MenuItem
            data-testid="go-to-reservation"
            onClick={() => {
              handleClose();
              navigate('/reservation');
            }}
            sx={{
              fontSize: '1.15rem',
            }}
          >
            Mes réservations
          </MenuItem>
        )}
        <MenuItem
          data-testid="disconnect"
          onClick={() => {
            handleClose();
            clearUser();
            navigate('/');
          }}
          sx={{
            fontSize: '1.15rem',
          }}
        >
          Se déconnecter
        </MenuItem>
      </Menu>
    </>
  );
};

export default AuthenticatedUserButtons;
