import React, { FormEvent, useContext, useState } from 'react';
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
import { UserContext } from '../../contexts/UserContext';
import createBatch from '../../models/batchService';
import { BatchProposal } from '../../types/types';
import { useNavigate } from 'react-router-dom';

const productTypes = [
  ['Fruit', 'fruit'],
  ['Légume', 'vegetable'],
  ['Produit laitier', 'dairy'],
  ['Viande', 'meat'],
  ['Boisson', 'drink'],
  ['Boulangerie', 'bakery'],
  ['Autres', 'others'],
];
const units = [
  ['Kilo', 'kg'],
  ['Litre', 'l'],
  ['Unité', 'pc'],
];

const products = [
  {
    name: 'Pomme',
    description: 'Un fruit délicieux et croquant.',
    type: 'fruit',
    unit: 'kg',
  },
  {
    name: 'Banane',
    description: 'Un fruit tropical riche en potassium.',
    type: 'fruit',
    unit: 'kg',
  },
  {
    name: 'Carotte',
    description: 'Un légume orange riche en vitamines.',
    type: 'vegetable',
    unit: 'kg',
  },
  {
    name: 'Tomate',
    description: 'Un légume/fruit juteux utilisé dans de nombreux plats.',
    type: 'vegetable',
    unit: 'kg',
  },
  {
    name: 'Lait',
    description: 'Un produit laitier essentiel pour la santé.',
    type: 'dairy',
    unit: 'l',
  },
  {
    name: 'Viande de boeuf',
    description: 'Une viande rouge riche en protéines.',
    type: 'meat',
    unit: 'kg',
  },
  {
    name: 'Eau',
    description: 'Une boisson essentielle pour l’hydratation.',
    type: 'drink',
    unit: 'l',
  },
  {
    name: 'Pain',
    description: 'Un produit de boulangerie de base.',
    type: 'bakery',
    unit: 'unit',
  },
  {
    name: 'Ajouter un nouveau produit',
    description: '',
    type: 'others',
    unit: '',
  },
];

const AddProductBatch = () => {
  const navigate = useNavigate();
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
  const [error, setError] = useState('');

  const { authenticatedUser } = useContext(UserContext);
  console.log(authenticatedUser);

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log('Données du lot de produit :', formData);
    const reqBody: BatchProposal = {
      product: {
        name: formData.productName,
        description: formData.description,
        type: formData.productType,
        unit: formData.unit,
      },
      photoUrl: 'testing',
      unitPrice: formData.price,
      availabilityDate: formData.availabilityDate,
      quantity: formData.quantity,
    };

    try {
      await createBatch(reqBody, authenticatedUser?.token ?? '');
      setError('');
      navigate('/');
    } catch (e) {
      setError(String(e).replace('Error:', ''));
    }
    // const batchData = {
    //   unitPrice: formData.price,
    //   disponibilityDate: formData.availabilityDate,
    //   stock: formData.quantity,
    //   product: {
    //     name: formData.productName,
    //     type: formData.productType,
    //     description: formData.description,
    //     unite: formData.unit,
    //   },
    //   photo: {
    //     url: formData.picture,
    //   },
    // };
  };

  if (authenticatedUser?.role != 'producer') {
    return (
      <Box>
        <Typography>Connectez vous !</Typography>
      </Box>
    );
  } else {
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
              <FormControl fullWidth sx={{ ...FieldStyle, width: '40%' }}>
                <InputLabel>Type de produit</InputLabel>
                <Select
                  name="productType"
                  defaultValue="Type du produit"
                  value={formData.productType}
                  onChange={handleSelectChange}
                >
                  {productTypes.map((type) => (
                    <MenuItem key={type[1]} value={type[1]}>
                      {type[0]}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Autocomplete
                options={products}
                sx={{
                  width: '58%',
                  ...FieldStyle,
                }}
                freeSolo
                renderInput={(product) => <TextField {...product} />}
                getOptionLabel={(option) => {
                  return typeof option === 'string' ? option : option.name;
                }}
                onInputChange={(_event, newInputValue) => {
                  setFormData((prev) => ({
                    ...prev,
                    productName: newInputValue,
                  }));
                }}
                onChange={(_event, value) => {
                  console.log(value);
                  if (typeof value === 'string') {
                    setFormData((prev) => ({
                      ...prev,
                      productName: value,
                    }));
                  } else if (value) {
                    setFormData((prev) => ({
                      ...prev,
                      productName: value.name,
                      description: value.description,
                      productType: value.type,
                      unit: value.unit,
                    }));
                  }
                }}
              />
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
                  <MenuItem key={unit[1]} value={unit[1]}>
                    {unit[0]}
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
            {error.length > 0 && <Typography color="red">{error}</Typography>}
          </Stack>
        </form>
      </Box>
    );
  }
};

export default AddProductBatch;
