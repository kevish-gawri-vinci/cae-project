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
          <img src={logo} alt="Logo" style={{ height: 200 }} />
        </Button>
        <Button
          size="large"
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ fontSize: '1.5rem' }}
        >
          Accueil
        </Button>
        <Button color="inherit" onClick={() => navigate('/productPage')}>
          Produits
        </Button>
        <Button color="inherit" onClick={() => navigate('/productPageById')}>
          puoductById
        </Button>
        <BasketPopover />
        {authenticatedUser ? (
          <>
            <Button
              color="inherit"
              onClick={() => clearUser()}
              size="large"
              sx={{ fontSize: '1.5rem' }}
            >
              Se déconnecter
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate('/profile')}
              size="large"
              sx={{ fontSize: '1.5rem' }}
            >
              Mon profil
            </Button>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Bonjour cher{authenticatedUser.firstName}
            </Typography>
            
          </>
        ) : (
          <>
            <Button
              size="large"
              color="inherit"
              onClick={() => navigate('/register')}
              sx={{ fontSize: '1.5rem' }}
            >
              s'inscrire
            </Button>
            <Button
              size="large"
              color="inherit"
              onClick={() => navigate('/login')}
              sx={{ fontSize: '1.5rem' }}
            >
              Se connecter
            </Button>
            <Button color="inherit" onClick={() => navigate('/addBatch')}>
              Proposer un lot
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
