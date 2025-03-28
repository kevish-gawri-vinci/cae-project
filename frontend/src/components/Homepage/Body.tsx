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
import { UserContextType } from '../../types/types';
import { UserContext } from '../../contexts/UserContext';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import tomate from '../../assets/images/tomato.jpg';
import wagyu from '../../assets/images/wagyu.jpg';
import lait from '../../assets/images/lait.png';

const products = [
  {
    title: 'La tomate Fandango',
    subheader: 'Mise en vente le 18 mars 2025',
    image: tomate,
    description:
      'La tomate Fandango est une variété de tomate qui produit des fruits de taille moyenne à grande, de couleur rouge vif. Elle est très appréciée pour sa saveur sucrée et sa chair juteuse.',
    price: '1,50 €',
  },
  {
    title: 'Steak de Wagyu de la ferme',
    subheader: 'Mise en vente le 20 mars 2025',
    image: wagyu,
    description:
      'Le Wagyu est de la viande de boeuf japonaise réputée pour sa tendreté et son goût exceptionnel. Elle est riche en acides gras insaturés, ce qui lui confère une saveur unique et une texture fondante.',
    price: '10€ / kg',
  },
  {
    title: 'Le lait de la ferme de la Shepard',
    subheader: 'Mise en vente le 22 mars 2025',
    image: lait,
    description:
      'Le lait de la ferme de la Shepard est un lait entier, riche en protéines et en calcium. Il est produit à partir de vaches élevées en plein air et nourries avec des aliments naturels.',
    price: '1,20 € / pièce',
  },
];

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

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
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
      <div style={{ maxWidth: 345 }}>
        <Slider {...settings}>
          {products.map((product, index) => (
            <Card
              key={index}
              sx={{
                maxWidth: 400,
                bgcolor: 'primary.main',
                color: 'secondary',
              }}
            >
              <CardHeader title={product.title} subheader={product.subheader} />
              <CardMedia
                component="img"
                height="194"
                image={product.image}
                alt={product.title}
              />
              <CardContent>
                <Typography variant="body2" sx={{ color: 'secondary.main' }}>
                  {product.description}
                </Typography>
                <br />
                <Typography variant="body2" sx={{ color: 'secondary.main' }}>
                  Prix : {product.price}
                </Typography>
              </CardContent>
              <CardActions disableSpacing>
                <IconButton
                  aria-label="add to favorites"
                  sx={{ color: 'white' }}
                >
                  <FavoriteIcon color="secondary" />
                </IconButton>
              </CardActions>
            </Card>
          ))}
        </Slider>
      </div>
      <br></br>
      <br></br>
      <Card sx={{ maxWidth: 345, bgcolor: 'primary.main', color: 'secondary' }}>
        <CardHeader title="Terroir & Cie" subheader="Adresse et Horaire" />
        <CardContent>
          <Typography variant="body2" sx={{ color: 'secondary.main' }}>
            Rue du Bon Terroir, 7, 6980 Valfontain, Belgique
          </Typography>
          <Typography variant="body2" sx={{ color: 'secondary.main' }}>
            Heures d'ouverture du magasin :
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'secondary.main' }}
            marginTop={2}
          >
            - Mardi de 16h à 20h
            <br />- Jeudi de 18h à 21h
          </Typography>
        </CardContent>
      </Card>
      <br />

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
