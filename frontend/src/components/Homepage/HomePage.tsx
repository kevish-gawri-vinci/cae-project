import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Container,
  Stack,
  TextField,
  InputAdornment,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import Carrousel from './Carrousel.tsx';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';
// import { UserContextType } from '../../types/types.ts';
// import { UserContext } from '../../contexts/UserContext.tsx';
import { Batch } from '../../types/batchTypes.ts';
import ProductCardHomepage from '../Products/ProductCardHomepage.tsx';

const HomePage = () => {
  // const { authenticatedUser } = useContext<UserContextType>(UserContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const batch1: Batch = {
    id: 0,
    name: 'Pommes Bio',
    description: 'Délicieuses pommes biologiques fraîchement récoltées.',
    unit: 'kg',
    unitPrice: 3.5,
    photo:
      'https://images.unsplash.com/photo-1589217157232-464b505b197f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    availableQuantity: 50,
    type: 'Fruits',
  };

  const batch2: Batch = {
    id: 52,
    name: 'Carottes Fraîches',
    description: 'Carottes croquantes parfaites pour vos repas.',
    unit: 'kg',
    unitPrice: 2.0,
    photo:
      'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    availableQuantity: 30,
    type: 'Légume',
  };

  const allProducts = [batch1, batch2];

  const filteredProducts = allProducts.filter((batch) => {
    const matchesSearch = batch.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = selectedType
      ? batch.type.toLowerCase() === selectedType.toLowerCase()
      : true;
    return matchesSearch && matchesType;
  });

  return (
    <Container sx={{ marginTop: '20px' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <FormControl fullWidth>
          <InputLabel id="select-product-type" color="secondary">
            Type de produit
          </InputLabel>
          <Select
            labelId="select-product-type"
            id="select-type"
            label="ProductType"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            color="secondary"
          >
            <MenuItem value="">Tous</MenuItem>
            <MenuItem value="Légume">Légumes</MenuItem>
            <MenuItem value="Fruit">Fruits</MenuItem>
            <MenuItem value="Boulangerie">Boulangerie</MenuItem>
            <MenuItem value="Viandes">Viandes</MenuItem>
            <MenuItem value="Produits laitiers">Produits laitiers</MenuItem>
            <MenuItem value="Boissons">Boissons</MenuItem>
            <MenuItem value="Autres">Autres</MenuItem>
          </Select>
        </FormControl>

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

      <Carrousel />

      <Card sx={{ padding: 2, boxShadow: 'none', border: 'none' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',

            gap: 4,

            padding: 3,
            width: '100%',
          }}
        >
          {filteredProducts.map((batch) => (
            <ProductCardHomepage key={batch.id} batch={batch} />
          ))}
        </Box>
      </Card>

      {/* Carte centrée avec les horaires */}
      <Box display="flex" justifyContent="center" mt={4}>
        <Card
          sx={{ maxWidth: 345, bgcolor: 'primary.main', color: 'secondary' }}
        >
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
      </Box>
    </Container>
  );
};

export default HomePage;
