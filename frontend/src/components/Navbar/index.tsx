import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';

import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import logo from '../../assets/images/logo.png';
import BasketPopover from '../Basket/BasketPop';

const NavBar = () => {
  const { authenticatedUser, clearUser } =
    useContext<UserContextType>(UserContext);
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      sx={{ marginBottom: 2, padding: 1, width: '100%' }}
    >
      <Toolbar>
        <Button onClick={() => navigate('/')} sx={{ padding: 0 }}>
          <img src={logo} alt="Logo" style={{ height: 150 }} />
        </Button>

        <Button color="inherit" onClick={() => navigate('/')}>
          Accueil
        </Button>
        <Button color="inherit" onClick={() => navigate('/productPage')}>
          Produits
        </Button>
        {authenticatedUser ? (
          <>
            <Button color="inherit" onClick={() => clearUser()}>
              Se déconnecter
            </Button>
            <Button color="inherit" onClick={() => navigate('/profile')}>
              Mon profil
            </Button>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Bonjour cher{authenticatedUser.firstName}
            </Typography>
            <BasketPopover />
          </>
        ) : (
          <>
            <Button color="inherit" onClick={() => navigate('/register')}>
              s'inscrire
            </Button>
            <Button color="inherit" onClick={() => navigate('/login')}>
              Se connecter
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
