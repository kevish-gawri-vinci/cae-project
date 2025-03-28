import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Container,
  Stack,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
} from '@mui/material';
import Body from './Body.tsx';
import SearchIcon from '@mui/icons-material/Search';
import { useContext } from 'react';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { Batch } from '../../types/basketTypes.ts';

const HomePage = () => {
  const { addToBasket } = useContext(BasketContext);
  // Création de deux produits
  const batch1: Batch = {
    id: 1,
    produit: {
      id: 101,
      name: 'Pommes Bio',
      description: 'Délicieuses pommes biologiques fraîchement récoltées.',
      unite: 'kg',
      type: 'Fruit',
    },
    unitPrice: 3.5,
    disponibilityDate: new Date('2025-04-10'),
    price: 3.5 * 2, // Prix pour 2 kg
    photo: { url: 'https://images.unsplash.com/photo-1589217157232-464b505b197f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    stock: 50,
    quantitySolde: 20,
    quantityReserved: 2,
  };

  const batch2: Batch = {
    id: 2,
    produit: {
      id: 102,
      name: 'Carottes Fraîches',
      description: 'Carottes croquantes parfaites pour vos repas.',
      unite: 'kg',
      type: 'Légume',
    },
    unitPrice: 2.0,
    disponibilityDate: new Date('2025-04-12'),
    price: 2.0 * 3, // Prix pour 3 kg
    photo: { url: 'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    stock: 30,
    quantitySolde: 10,
    quantityReserved: 3,
  };

  return (
    <Container sx={{ marginTop: '20px' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        {/* Sélecteur de type de produit */}
        <FormControl fullWidth>
          <InputLabel id="select-product-type" color="secondary">
            Type de produit
          </InputLabel>
          <Select
            labelId="select-product-type"
            id="select-type"
            label="ProductType"
            defaultValue="legumes"
            color="secondary"
          >
            <MenuItem value="legumes">Légumes</MenuItem>
            <MenuItem value="fruits">Fruits</MenuItem>
            <MenuItem value="boulangerie">Boulangerie</MenuItem>
            <MenuItem value="viandes">Viandes</MenuItem>
            <MenuItem value="Produits laitiers">Produits laitiers</MenuItem>
            <MenuItem value="boissons">Boissons</MenuItem>
            <MenuItem value="autres">Autres</MenuItem>
          </Select>
        </FormControl>

        {/* Barre de recherche avec InputProps (solution correcte) */}
        <TextField
          variant="outlined"
          placeholder="Rechercher un produit..."
          fullWidth
          color="secondary"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="secondary" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {/* Affichage des produits */}
      <Grid container spacing={2} sx={{ marginTop: 2 }}>
        {[batch1, batch2].map((batch) => (
          <Grid item xs={12} sm={6} md={4} key={batch.id}>
            <Card sx={{ maxWidth: 300, padding: 2 }}>
              <CardMedia
                component="img"
                height="140"
                image={batch.photo.url}
                alt={batch.produit.name}
              />
              <CardContent>
                <Typography variant="h6">{batch.produit.name}</Typography>
                <Typography variant="body2">
                  {batch.produit.description}
                </Typography>
                <Typography variant="body1">Prix: {batch.price}€</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ marginTop: 1 }}
                  onClick={() => addToBasket(batch)}
                >
                  Ajouter au panier
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Body />
    </Container>
  );
};

export default HomePage;
