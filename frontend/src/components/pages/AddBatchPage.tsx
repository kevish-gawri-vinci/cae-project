import React, { FormEvent, useContext, useEffect, useState } from 'react';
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
  CircularProgress,
  Container,
} from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import {
  BatchContextType,
  Product,
  BatchProposal,
} from '../../types/batchTypes';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { PhotoInputProvider } from '../../contexts/PhotoInputContext';
import PhotoSection from '../Photo/PhotoSection';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import { AlertContext } from '../../contexts/AlertContext';

const units = [
  ['Kilo', 'kg'],
  ['Litre', 'l'],
  ['Unité', 'pc'],
];
const defaultDate = dayjs().add(3, 'day').startOf('day');

const AddProductBatch = () => {
  const { fetchProductsByName, createbatch } =
    useContext<BatchContextType>(BatchContext);
  const { isReady } = useContext<UserContextType>(UserContext);
  const { showSuccessMessage } = useContext(AlertContext);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [productTypes, setProductTypes] = useState<
    { id: number; type: string; label: string }[]
  >([]);
  const [loadingProductTypes, setLoadingProductTypes] = useState(true);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productType: '',
    productName: '',
    description: '',
    unit: '',
    availabilityDate: defaultDate,
    quantity: '',
    price: '',
    picture: '',
  });
  const [error, setError] = useState('');
  const [image, setImage] = useState<File | undefined>(undefined);
  const [photoUrl, setPhotoUrl] = useState('');
  const [isProductFieldsDisabled, setIsProductFieldsDisabled] = useState(false);

  // Fetch product types from the backend API - direct API call similar to HomePage
  useEffect(() => {
    const fetchProductTypes = async () => {
      setLoadingProductTypes(true);
      try {
        const response = await fetch('/api/products/types', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch product types');
        }

        const data = await response.json();
        // Transform the data to match our component needs
        const transformedData = data.map(
          (item: { id: number; type: string }) => ({
            id: item.id,
            type: item.type,
            // Add display label mapping based on type
            label: getTypeLabel(item.type),
          }),
        );

        setProductTypes(transformedData);
      } catch (err) {
        console.error('Error fetching product types:', err);
        setError('Error loading product types. Please try again later.');
      } finally {
        setLoadingProductTypes(false);
      }
    };

    fetchProductTypes();
  }, []);

  // Helper function to get display labels for product types
  const getTypeLabel = (type: string): string => {
    switch (type) {
      case 'fruit':
        return 'Fruit';
      case 'vegetable':
        return 'Légume';
      case 'dairy':
        return 'Produit laitier';
      case 'meat':
        return 'Viande';
      case 'drink':
        return 'Boisson';
      case 'bakery':
        return 'Boulangerie';
      case 'other':
        return 'Autres';
      default:
        return type.charAt(0).toUpperCase() + type.slice(1);
    }
  };

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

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

  const shouldDisableDate = (date: Dayjs) => {
    return date.isBefore(defaultDate, 'day');
  };

  const handleDateChange = (newValue: Dayjs | null) => {
    setFormData((prev) => ({
      ...prev,
      availabilityDate: newValue || defaultDate,
    }));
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
      photoUrl: photoUrl,
      photoFile: image,
      unitPrice: formData.price,
      availabilityDate: formData.availabilityDate.format('YYYY-MM-DD'),
      quantity: formData.quantity,
    };

    if (
      !formData.productName ||
      !formData.description ||
      !formData.productType ||
      !formData.unit ||
      !formData.price ||
      !formData.availabilityDate ||
      !formData.quantity
    ) {
      setError('Champs invalides');
      return;
    }
    try {
      await createbatch(reqBody);
      setError('');
      showSuccessMessage('Lot crée avec succès !');
      navigate('/productPage');
    } catch (e) {
      setError(String(e).replace('Error:', ''));
    }
  };

  const handleProductSearch = async (searchValue: string) => {
    if (searchValue && searchValue.length > 2) {
      try {
        const response = await fetchProductsByName(searchValue);
        setProducts(response);
        return response;
      } catch (err) {
        console.error('Error searching products:', err);
        return [];
      }
    }
    return [];
  };

  if (loading || loadingProductTypes) {
    return (
      <Container
        maxWidth="sm"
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

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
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
              <Autocomplete
                options={products}
                sx={{
                  width: '58%',
                  ...FieldStyle,
                }}
                freeSolo
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Nom du produit"
                    placeholder="Rechercher un produit..."
                  />
                )}
                getOptionLabel={(option) => {
                  return typeof option === 'string'
                    ? option
                    : (option as { name: string }).name;
                }}
                onInputChange={async (_event, newInputValue) => {
                  setFormData((prev) => ({
                    ...prev,
                    productName: newInputValue,
                  }));
                  setIsProductFieldsDisabled(false);

                  if (newInputValue.length > 2) {
                    const response = await handleProductSearch(newInputValue);
                    if (
                      response &&
                      response.length > 0 &&
                      response[0]?.name === newInputValue
                    ) {
                      setIsProductFieldsDisabled(true);
                      setFormData((prev) => ({
                        ...prev,
                        productName: response[0].name,
                        description: response[0].description,
                        productType: response[0].type,
                        unit: response[0].unit,
                      }));
                    }
                  }
                }}
                onChange={(
                  _event,
                  value:
                    | string
                    | {
                        name: string;
                        description: string;
                        type: string;
                        unit: string;
                      }
                    | null,
                ) => {
                  if (typeof value === 'string') {
                    setFormData((prev) => ({
                      ...prev,
                      productName: value,
                    }));
                  } else if (value) {
                    setIsProductFieldsDisabled(true);
                    setFormData((prev) => ({
                      ...prev,
                      productName: value.name,
                      description: value.description,
                      productType: value.type,
                      unit: value.unit,
                    }));
                  }
                }}
                data-testid="product-name"
              />
              <FormControl fullWidth sx={{ ...FieldStyle, width: '40%' }}>
                <InputLabel>Type de produit</InputLabel>
                <Select
                  name="productType"
                  defaultValue=""
                  data-testid="product-type-select"
                  value={formData.productType}
                  onChange={handleSelectChange}
                  disabled={isProductFieldsDisabled}
                >
                  {productTypes.map((type) => (
                    <MenuItem key={type.id} value={type.type}>
                      {type.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
            {/* Description */}
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description du produit"
              name="description"
              placeholder="Description du produit"
              value={formData.description}
              onChange={handleTextFieldChange}
              sx={{
                ...FieldStyle,
                cursor: isProductFieldsDisabled ? 'not-allowed' : 'default',
              }}
              disabled={isProductFieldsDisabled}
            />
            {/* Unité et Date */}
            <FormControl fullWidth sx={{ ...FieldStyle }}>
              <InputLabel>Unité</InputLabel>
              <Select
                name="unit"
                defaultValue=""
                data-testid="unit-select"
                value={formData.unit}
                onChange={handleSelectChange}
                disabled={isProductFieldsDisabled}
              >
                {units.map((unit) => (
                  <MenuItem key={unit[1]} value={unit[1]}>
                    {unit[0]}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Divider variant="middle" />
            <DatePicker
              label="Disponibilité"
              name="availabilityDate"
              value={formData.availabilityDate}
              onChange={handleDateChange}
              minDate={defaultDate}
              format="YYYY-MM-DD"
              shouldDisableDate={shouldDisableDate}
              sx={{ marginTop: 2, width: 150 }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  inputProps: { 'data-testid': 'date-picker' },
                },
              }}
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
                inputProps={{ min: 0, step: '0.01' }}
                sx={{ ...FieldStyle }}
              />
            </Stack>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ textAlign: 'center' }}
            >
              Veuillez ajouter une photo de votre produit ou en choisir une
            </Typography>
            {/* Ajouter une photo */}
            <PhotoInputProvider
              photoFile={image}
              photoUrl={photoUrl}
              setPhotoFile={setImage}
              setPhotoUrl={setPhotoUrl}
            >
              <PhotoSection />
            </PhotoInputProvider>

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
            {error.length > 0 && <Typography color="red">{error}</Typography>}
          </Stack>
        </form>
      </Box>
    </LocalizationProvider>
  );
};

export default AddProductBatch;
