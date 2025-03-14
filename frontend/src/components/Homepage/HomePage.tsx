/* eslint-disable prettier/prettier */
/* eslint-disable spaced-comment */
/* eslint-disable prettier/prettier */
import { MenuItem, Select, InputLabel, FormControl, Container } from '@mui/material';
import Body from './Body.tsx';

const HomePage = () => {



    return (
      <Container sx={{marginTop:"20px"}}>
          <FormControl fullWidth>
              <InputLabel id="select-product-type">Type de produit</InputLabel>
              <Select
                  labelId="select-product-type"
                  id="select-type"
                  label="ProductType"
                  defaultValue="legumes"
                  /*onChange={handleChange}*/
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
            <Body />
      </Container>

      );




};

export default HomePage;
