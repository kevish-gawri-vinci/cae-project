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

const AddProductBatch = () => {
  const [formData, setFormData] = useState({
    productType: '',
    description: '',
    unit: '',
    availabilityDate: '',
    quantity: '',
    price: '',
    picture: '',
  });

  const handleTextFieldChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
        Ajouter un lot
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {/* Type de produit */}
          <FormControl fullWidth>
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

          {/* Description */}
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (max 120 mots)"
            name="description"
            defaultValue={'Description du produit'}
            value={formData.description}
            onChange={handleTextFieldChange}
          />

          {/* Unité et Date */}
          <Stack direction="row" spacing={2}>
            <FormControl fullWidth>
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
            <TextField
              fullWidth
              type="date"
              label="Disponibilité"
              InputLabelProps={{ shrink: true }}
              name="availabilityDate"
              value={formData.availabilityDate}
              onChange={handleTextFieldChange}
            />
          </Stack>

          {/* Quantité et Prix */}
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              label="Quantité"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleTextFieldChange}
            />
            <TextField
              fullWidth
              label="Prix demandé"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleTextFieldChange}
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
