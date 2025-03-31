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
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Définir les interfaces pour Unit et ProductType
interface Unit {
  id: number;
  name: string;
}

interface ProductType {
  id: number;
  name: string;
}

// Définir l'interface pour Product en incluant Unit et ProductType
interface Product {
  id: number;
  name: string;
  description: string;
  unit: Unit;
  type: ProductType;
  image: string;
  price: string;
}
const Body = ({ products = [] }: { products: Product[] }) => {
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

  // Condition pour afficher "Produit introuvable" si la liste est vide
  const renderProducts =
    Array.isArray(products) && products.length > 0 ? (
      products.map((product, index) => (
        <Card key={index} sx={{ bgcolor: 'primary.main', color: 'secondary' }}>
          <CardHeader title={product.name} subheader={product.type.name} />
          <CardMedia
            component="img"
            height="250"
            image={product.image}
            alt={product.name}
          />
          <CardContent>
            <Typography variant="body2" sx={{ color: 'secondary.main' }}>
              {product.description}
            </Typography>
            <br />
            <Typography variant="body2" sx={{ color: 'secondary.main' }}>
              Prix : {product.price} {product.unit.name}
            </Typography>
          </CardContent>
          <CardActions disableSpacing>
            <IconButton aria-label="add to favorites" sx={{ color: 'white' }}>
              <FavoriteIcon color="secondary" />
            </IconButton>
          </CardActions>
        </Card>
      ))
    ) : (
      <Typography
        variant="body2"
        sx={{ color: 'secondary.main', textAlign: 'center', marginTop: 2 }}
      >
        Aucun produit disponible
      </Typography>
    );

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
      <div style={{ width: 700 }}>
        <Slider {...settings}>{renderProducts}</Slider>
      </div>
      <br />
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
