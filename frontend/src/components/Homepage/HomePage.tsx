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
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { useContext, useState } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';
import { UserContextType } from '../../types/types.ts';
import { UserContext } from '../../contexts/UserContext.tsx';
import { Batche } from '../../types/batcheTypes.ts';

const HomePage = () => {
  const { addToBasket } = useContext<BasketContextType>(BasketContext);
  const { authenticatedUser } = useContext<UserContextType>(UserContext);

  // État pour la recherche par nom
  const [searchTerm, setSearchTerm] = useState('');

  // État pour le type sélectionné
  const [selectedType, setSelectedType] = useState(''); // Valeur initiale vide ou un type par défaut

  // Produits fictifs
  const batch1: Batche = {
    id: 0,
    product: {
      name: 'Pommes Bio',
      description: 'Délicieuses pommes biologiques fraîchement récoltées.',
      unit: 'kg',
      type: 'Fruit',
    },
    unitPrice: 3.5,
    availabilityDate: '2025-04-10',
    photo: {
      url: 'https://images.unsplash.com/photo-1589217157232-464b505b197f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    stock: 50,
    soldQuantity: 20,
    reserverdQuantity: 2,
    status: 'available',
  };

  const batch2: Batche = {
    id: 52,
    product: {
      name: 'Carottes Fraîches',
      description: 'Carottes croquantes parfaites pour vos repas.',
      unit: 'kg',
      type: 'Légume',
    },
    unitPrice: 2.0,
    availabilityDate: '2025-04-12',
    photo: {
      url: 'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    stock: 30,
    soldQuantity: 10,
    reserverdQuantity: 3,
    status: 'available',
  };

  const allProducts = [batch1, batch2];

  // Filtrage des produits en fonction du searchTerm et du selectedType
  const filteredProducts = allProducts.filter((batch) => {
    const matchesSearch = batch.product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = selectedType
      ? batch.product.type.toLowerCase() === selectedType.toLowerCase()
      : true; // Si aucun type sélectionné, ne filtre pas par type
    return matchesSearch && matchesType;
  });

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
            value={selectedType} // L'état qui gère le type sélectionné
            onChange={(e) => setSelectedType(e.target.value)} // Met à jour l'état lors du changement
            color="secondary"
          >
            <MenuItem value="">Tous</MenuItem>{' '}
            {/* Option pour tous les types */}
            <MenuItem value="Légume">Légumes</MenuItem>
            <MenuItem value="Fruit">Fruits</MenuItem>
            <MenuItem value="Boulangerie">Boulangerie</MenuItem>
            <MenuItem value="Viandes">Viandes</MenuItem>
            <MenuItem value="Produits laitiers">Produits laitiers</MenuItem>
            <MenuItem value="Boissons">Boissons</MenuItem>
            <MenuItem value="Autres">Autres</MenuItem>
          </Select>
        </FormControl>

        {/* Barre de recherche */}
        <TextField
          variant="outlined"
          placeholder="Rechercher un produit..."
          fullWidth
          color="secondary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="secondary" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {/* Affichage des produits filtrés */}
      <Grid container spacing={2} sx={{ marginTop: 2 }}>
        {filteredProducts.map((batch) => (
          <Grid item xs={12} sm={6} md={4} key={batch.id}>
            <Card sx={{ maxWidth: 300, padding: 2 }}>
              <CardMedia
                component="img"
                height="140"
                image={batch.photo.url}
                alt={batch.product.name}
              />
              <CardContent>
                <Typography variant="h6">{batch.product.name}</Typography>
                <Typography variant="body2">
                  {batch.product.description}
                </Typography>
                <Typography variant="body1">
                  Prix: {batch.unitPrice}€
                </Typography>
                {authenticatedUser?.role === 'customer' && (
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ marginTop: 1 }}
                    onClick={() => addToBasket(batch)}
                  >
                    Ajouter au panier
                  </Button>
                )}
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
