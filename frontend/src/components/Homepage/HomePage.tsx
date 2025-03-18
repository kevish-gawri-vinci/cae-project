import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Container,
  Stack,
  TextField,
  InputAdornment,
} from '@mui/material';
import Body from './Body.tsx';
import SearchIcon from '@mui/icons-material/Search';

const HomePage = () => {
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

      <Body />
    </Container>
  );
};

export default HomePage;
