import React, { FormEvent, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack,
  SelectChangeEvent,
  Divider,
  Autocomplete,
} from '@mui/material';

const productTypes = [
  'Fruit',
  'Légume',
  'Produit laitier',
  'Viande',
  'Boisson',
  'Boulangerie',
  'Autres',
];
const units = ['Kilo', 'Litre', 'Unité'];
const products = [
  'Pomme',
  'Banane',
  'Carotte',
  'Tomate',
  'Lait',
  'Viande de boeuf',
  'Eau',
  'Pain',
];

const AddProductBatch = () => {
  const [formData, setFormData] = useState({
    productType: '',
    productName: '',
    description: '',
    unit: '',
    availabilityDate: '',
    quantity: '',
    price: '',
    picture: '',
  });

  const FieldStyle = {
    '& .MuiInputBase-input': { color: 'black' },
    '& .MuiOutlinedInput-root': {
      '& fieldset': { borderColor: 'primary.dark' },
      '&:hover fieldset': { borderColor: 'black' },
      '&.Mui-focused fieldset': { borderColor: 'black' },
    },
    '& .MuiInputLabel-root': { color: 'black' },
    '& .MuiInputLabel-root.Mui-focused': {
      color: 'black',
      backgroundColor: 'primary.light',
      padding: '0 1px',
    },
  };

  const handleTextFieldChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNumberFieldChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;

    if (value === '' || (!isNaN(Number(value)) && Number(value) >= 0)) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Données du lot de produit :', formData);
    const batchData = {
      unitPrice: formData.price,
      disponibilityDate: formData.availabilityDate,
      stock: formData.quantity,
      product: {
        name: formData.productName,
        type: formData.productType,
        description: formData.description,
        unite: formData.unit,
      },
      photo: {
        url: formData.picture,
      },
  };

  return (
    <Box
      sx={{
        margin: 'auto',
        maxWidth: '75%',
        padding: 3,
        backgroundColor: 'primary.light',
        boxShadow: 2,
        borderRadius: 2,
        borderColor: 'black',
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
        Ajouter un lot
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {/* Type de produit */}
          <Stack direction="row" spacing={2}>
            <FormControl fullWidth sx={{ ...FieldStyle }}>
              <InputLabel>Type de produit</InputLabel>
              <Select
                name="productType"
                defaultValue="Type du produit"
                value={formData.productType}
                onChange={handleSelectChange}
              >
                {productTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Autocomplete options = {} renderInput = {(product) => <TextField {...product} /> } >
              
            </Autocomplete>
          </Stack>

          {/* Description */}
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description du produit"
            name="description"
            defaultValue={'Description du produit'}
            value={formData.description}
            onChange={handleTextFieldChange}
            sx={{ ...FieldStyle }}
          />

          {/* Unité et Date */}
          <FormControl fullWidth sx={{ ...FieldStyle }}>
            <InputLabel>Unité</InputLabel>
            <Select
              name="unit"
              defaultValue="Unité"
              value={formData.unit}
              onChange={handleSelectChange}
            >
              {units.map((unit) => (
                <MenuItem key={unit} value={unit}>
                  {unit}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Divider variant="middle" />
          <TextField
            fullWidth
            type="date"
            label="Disponibilité"
            InputLabelProps={{ shrink: true }}
            name="availabilityDate"
            value={formData.availabilityDate}
            onChange={handleTextFieldChange}
            sx={{ ...FieldStyle }}
          />

          {/* Quantité et Prix */}
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              label="Quantité"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleNumberFieldChange}
              inputProps={{ min: 0 }}
              sx={{ ...FieldStyle }}
            />
            <TextField
              fullWidth
              label="Prix unitaire demandé"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleNumberFieldChange}
              inputProps={{ min: 0 }}
              sx={{ ...FieldStyle }}
            />
          </Stack>
          <Typography variant="body2" color="textSecondary">
            Veuillez ajouter une photo de votre produit ou en choisir une
          </Typography>
          {/* Ajouter une photo */}
          <Button
            variant="outlined"
            component="label"
            sx={{ backgroundColor: '#785725' }}
          >
            <Typography color="white" fontWeight="bold">
              Ajouter une photo
            </Typography>
            <input type="file" hidden />
          </Button>

          {/* Bouton de soumission */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            onSubmit={handleSubmit}
            sx={{ backgroundColor: 'black' }}
          >
            <Typography color="white" fontWeight="bold">
              Proposer à la vente
            </Typography>
          </Button>
        </Stack>
      </form>
    </Box>
  );
};

export default AddProductBatch;