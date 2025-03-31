import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Container,
  Stack,
  TextField,
  InputAdornment,
  SelectChangeEvent,
} from '@mui/material';
import Body from './Body.tsx';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [productType, setProductType] = useState('legumes');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filteredByType, setFilteredByType] = useState([]);

  // Fonction de recherche de produit par mot-clé
  const handleSearchChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const keyword = event.target.value;
    setSearchKeyword(keyword);

    try {
      const response = await axios.get('/products/searchByKeyword', {
        params: {
          keyword: keyword,
        },
      });
      setFilteredProducts(response.data);
    } catch (error) {
      console.error('Erreur lors de la recherche de produits:', error);
    }
  };

  // Fonction de recherche de produit par type
  const handleProductTypeSearch = async () => {
    try {
      const response = await axios.get('/products/searchByType', {
        params: {
          type: productType,
        },
      });
      setFilteredByType(response.data);
    } catch (error) {
      console.error('Erreur lors de la recherche de produits par type:', error);
    }
  };

  // Fonction pour changer le type de produit (utiliser SelectChangeEvent)
  const handleProductTypeChange = (event: SelectChangeEvent<string>) => {
    setProductType(event.target.value);
    handleProductTypeSearch(); // Recherche après avoir changé le type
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
            value={productType}
            onChange={handleProductTypeChange} // Met à jour le type de produit sélectionné
            color="secondary"
          >
            <MenuItem value="legumes">Légumes</MenuItem>
            <MenuItem value="fruits">Fruits</MenuItem>
            <MenuItem value="boulangerie">Boulangerie</MenuItem>
            <MenuItem value="viandes">Viandes</MenuItem>
            <MenuItem value="produits_laitiers">Produits laitiers</MenuItem>
            <MenuItem value="boissons">Boissons</MenuItem>
            <MenuItem value="autres">Autres</MenuItem>
          </Select>
        </FormControl>

        {/* Barre de recherche avec InputProps */}
        <TextField
          variant="outlined"
          placeholder="Rechercher un produit..."
          fullWidth
          color="secondary"
          value={searchKeyword}
          onChange={handleSearchChange} // Met à jour la recherche
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="secondary" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {/* Affichage des résultats de la recherche par mot-clé ou par type */}
      <Body products={searchKeyword ? filteredProducts : filteredByType} />
    </Container>
  );
};

export default HomePage;
