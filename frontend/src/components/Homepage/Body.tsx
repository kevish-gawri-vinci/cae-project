import {
  Container,
  Snackbar,
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
} from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { UserContextType } from '../../types';
import { UserContext } from '../../contexts/UserContext';
import FavoriteIcon from '@mui/icons-material/Favorite';
import tomate from '../../assets/images/tomato.jpg';

const Body = () => {
  const [connected, setConnected] = useState(false);
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  useEffect(() => {
    if (authenticatedUser != null) {
      setConnected(true);
    }
  }, [authenticatedUser]);

  const handleSnackbarClose = () => {
    setConnected(false);
  };

  return (
    <Container
      component="main"
      sx={{
        mt: 8,
        mb: 2,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
      maxWidth="sm"
    >
      <Typography
        variant="h2"
        component="p"
        gutterBottom
        sx={{ fontSize: '1.5rem', textAlign: 'center' }}
      >
        Rue du Bon Terroir, 7, 6980 Valfontain, Belgique <br />
        <br />
        Heures d'ouverture du magasin :<br />
        - Mardi de 16h à 20h
        <br />- Jeudi de 18h à 21h
      </Typography>

      <Card sx={{ maxWidth: 345, bgcolor: 'primary.main', color: 'secondary' }}>
        <CardHeader title="La tomate Fandango" subheader="18 mars 2025" />
        <CardMedia
          component="img"
          height="194"
          image={tomate}
          alt="La tomate Fandango"
        />
        <CardContent>
          <Typography variant="body2" sx={{ color: 'secondary.main' }}>
            La tomate Fandango est une variété de tomate qui produit des fruits
            de taille moyenne à grande, de couleur rouge vif. Elle est très
            appréciée pour sa saveur sucrée et sa chair juteuse.
          </Typography>
          <br></br>
          <Typography variant="body2" sx={{ color: 'secondary.main' }}>
            Prix Unitaire :1,50 €
          </Typography>
        </CardContent>
        <CardActions disableSpacing>
          <IconButton aria-label="add to favorites" sx={{ color: 'white' }}>
            <FavoriteIcon color="secondary" />
          </IconButton>
        </CardActions>
      </Card>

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
