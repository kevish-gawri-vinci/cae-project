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
  Grid,
  CircularProgress,
} from '@mui/material';
import Carrousel from './Carrousel.tsx';
import SearchIcon from '@mui/icons-material/Search';
import { useContext, useEffect, useState } from 'react';
// import { UserContextType } from '../../types/types.ts';
// import { UserContext } from '../../contexts/UserContext.tsx';
import { BatchContext } from '../../contexts/BatchContext.tsx';
import { Batch, ProductType } from '../../types/batchTypes.ts';
import ProductCardHomepage from '../Products/ProductCardHomepage.tsx';

const HomePage = () => {
  // const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const { getAllbatches } = useContext(BatchContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [allProducts, setAllProducts] = useState<Batch[]>([]);
  const [recentBatchs, setRecentBatches] = useState<Batch[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); // Correction ici

  useEffect(() => {
    const fetchProductTypes = async () => {
      try {
        const response = await fetch('/api/products/types');
        if (!response.ok) {
          throw new Error(
            'Erreur lors de la récupération des types de produits',
          );
        }
        const data = await response.json();
        setProductTypes(data);
      } catch (error) {
        console.error('Erreur:', error);
        setError('Erreur lors du chargement des types de produits');
      } finally {
        setLoading(false);
      }
    };

    fetchProductTypes();
  }, []);

  useEffect(() => {
    const fetchBatches = async () => {
      const allBatches = await getAllbatches();
      if (allBatches) {
        const sorted = [...allBatches].sort((a, b) => b.id - a.id);
        setRecentBatches(sorted.slice(0, 3));
        setAllProducts(sorted);
      }
    };
    fetchBatches();
  }, [getAllbatches]);

  const filteredProducts = allProducts.filter((batch) => {
    const matchesSearch = batch.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = selectedType ? batch.type === selectedType : true;
    return matchesSearch && matchesType;
  });

  const handleRemoveBatch = (id: number) => {
    setAllProducts((prev) => prev.filter((batch) => batch.id !== id));
  };

  if (loading) {
    return (
      <Container
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '300px',
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  // Afficher l'erreur si elle existe
  if (error) {
    return (
      <Container>
        <Typography color="error" variant="h6" align="center" sx={{ my: 4 }}>
          {error}
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ marginTop: '20px' }}>
      <Carrousel batches={recentBatchs} />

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
            {productTypes.map((type) => (
              <MenuItem key={type.id} value={type.id}>
                {type.name}
              </MenuItem>
            ))}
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

      <Carrousel batches={recentBatchs} />

      <Grid container spacing={2} sx={{ marginTop: 2 }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((batch) => (
            <Grid item xs={12} sm={6} md={4} key={batch.id}>
              <ProductCardHomepage batch={batch} onRemove={handleRemoveBatch} />
            </Grid>
          ))
        ) : (
          <Typography>Aucun produit trouvé</Typography>
        )}
      </Grid>

      {/* Carte centrée avec les horaires */}
      <Box display="flex" justifyContent="center" mt={4}>
        <Card
          sx={{
            maxWidth: 345,
            bgcolor: 'primary.main',
            color: 'secondary',
            marginBottom: 5,
          }}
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
        <br />
        <br />
      </Box>
    </Container>
  );
};

export default HomePage;
