import { Container, Snackbar, Typography } from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { UserContextType } from '../../types';
import { UserContext } from '../../contexts/UserContext';

const Body = () => {
  const [connected, setConnected] = useState(false);
  const { authenticatedUser } =
    useContext<UserContextType>(UserContext);
  useEffect(() => {
    if (authenticatedUser != null){
      setConnected(true);
    }
  }, [authenticatedUser]);

  const handleSnackbarClose = () => {
    setConnected(false);
  }

  return (
    <Container component="main" sx={{ mt: 8, mb: 2, flex: '1' }} maxWidth="sm">
      <Typography
        variant="h2"
        component="p"
        gutterBottom
        sx={{ fontSize: '1.5rem' }}
      >
        Rue du Bon Terroir, 7, 6980 Valfontain, Belgique <br />
        <br />
        Heures d'ouverture du magasin :<br />
        - Mardi de 16h à 20h
        <br />- Jeudi de 18h à 21h
      </Typography>
      <Typography
        variant="h2"
        component="h3"
        gutterBottom
        sx={{ fontSize: '1.5rem', marginTop: '50px', marginBottom: '50px' }}
      >
        Ceci sera un carousel d'images
      </Typography>
      <Typography
        variant="h2"
        component="h2"
        gutterBottom
        sx={{ fontSize: '1.5rem', marginTop: '50px', marginBottom: '50px' }}
      >
        Ceci est la plus belle tomate du monde <br />
        prix unitaire : 5€
      </Typography>
      <Snackbar
        open={connected}
        autoHideDuration={2500}
        message="Vous êtes connectés"
        onClose={handleSnackbarClose}
      />
    </Container>
  );
};

export default Body;
