import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';

import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import logo from '../../assets/images/logo.png';
import BasketPopover from '../Basket/BasketPop';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { BasketContextType } from '../../types/basketTypes.ts';

const NavBar = () => {
  const { authenticatedUser, clearUser } =
    useContext<UserContextType>(UserContext);
  const navigate = useNavigate();

  const { clearBasket } = useContext<BasketContextType>(BasketContext);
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
          sx={{ fontSize: '1.25rem' }}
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
              onClick={() => {
                clearUser();
                clearBasket();
              }}
              size="large"
              sx={{ fontSize: '1.25rem' }}
            >
              Se déconnecter
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate('/profile')}
              size="large"
              sx={{ fontSize: '1.25rem' }}
            >
              Mon profil
            </Button>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Bonjour cher{authenticatedUser.firstName}
            </Typography>
            {/* TODO: adapter aux roles */}
            <Button
              color="inherit"
              onClick={() => navigate('/addBatch')}
              sx={{ fontSize: '1.25rem' }}
            >
              Proposer un lot
            </Button>
          </>
        ) : (
          <>
            <Button
              size="large"
              color="inherit"
              onClick={() => navigate('/register')}
              sx={{ fontSize: '1.25rem' }}
            >
              s'inscrire
            </Button>
            <Button
              size="large"
              color="inherit"
              onClick={() => navigate('/login')}
              sx={{ fontSize: '1.25rem' }}
            >
              Se connecter
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
