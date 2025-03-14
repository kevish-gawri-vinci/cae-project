/* eslint-disable prettier/prettier */
import { Container, Typography } from '@mui/material';

const Body = () => {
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
    </Container>
  );
};

export default Body;
