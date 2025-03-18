/* eslint-disable no-fallthrough */
import { useState, ChangeEvent, FormEvent, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Alert,
  TextField,
  Typography,
  Backdrop,
  CircularProgress,
  Stack,
} from '@mui/material';
import { UserContextType } from '../../types';
import { UserContext } from '../../contexts/UserContext';
import './index.css';

const RegisterPage = () => {
  const { registerUser }: UserContextType = useContext(UserContext);
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    lastName: '',
    firstName: '',
    street: '',
    number: '',
    zipCode: '',
    city: '',
    phoneNumber: '',
    email: '',
    password: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(false);

    // Check of all fields

    const emptyFields = [];
    if (formData.title.length == 0) emptyFields.push('Civilité');
    if (formData.lastName.length === 0) emptyFields.push('Nom');
    if (formData.firstName.length === 0) emptyFields.push('Prénom');
    if (formData.street.length === 0) emptyFields.push('Rue');
    if (formData.number.length === 0) emptyFields.push('Numéro de bâtiment');
    if (formData.zipCode.length === 0) emptyFields.push('Code postal');
    if (formData.city.length === 0) emptyFields.push('Ville');
    if (formData.email.length === 0) emptyFields.push('Email');
    if (formData.password.length === 0) emptyFields.push('Mot de passe');

    if (emptyFields.length > 0) {
      // Set error message
      let emptyFieldError = 'Veuillez remplir les champs suivants: \n';
      emptyFields.forEach((field) => {
        emptyFieldError += `-  ${field} \n`;
      });
      setError(true);
      console.log(emptyFieldError);
      setErrorMessage(emptyFieldError);
      return;
    }

    // Concaténation des champs en une seule adresse
    const address = `${formData.street} ${formData.number}, ${formData.zipCode} ${formData.city}, Belgique`;

    // Création d'un nouvel objet avec l'adresse fusionnée
    const userData = {
      ...formData,
      address, // Ajout de l'adresse concaténée
    };

    console.log('Utilisateur enregistré:', userData);
    setIsLoading(true);
    try {
      await registerUser(userData);
      setIsSuccessful(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error("Erreur lors de l'inscription :", error);
      setError(true);
      setIsLoading(false);
      setErrorMessage(String(error));
    }
  };

  return (
    <>
      <Backdrop
        open={isLoading}
        sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
      >
        {isSuccessful ? (
          <Typography
            sx={{
              color: 'white',
              backgroundColor: 'green',
              borderRadius: '8px',
              padding: '5px',
            }}
          >
            Compte crée !
          </Typography>
        ) : (
          <CircularProgress />
        )}
        {/* <Box>
          <Typography>Testing</Typography>
        </Box> */}
      </Backdrop>
      <Box
        sx={{
          margin: 2,
          padding: 3,
          backgroundColor: 'primary.light',
          borderRadius: 4,
          boxShadow: 2,
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Ajoutez un utilisateur
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={1.5}>
            {/* Civilité */}
            <TextField
              fullWidth
              label="Civilité"
              color="secondary"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
            <Stack direction="row" spacing={1.5}>
              {/* Nom */}
              <TextField
                fullWidth
                label="Nom"
                color="secondary"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />

              {/* Prénom */}
              <TextField
                fullWidth
                label="Prénom"
                color="secondary"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            </Stack>

            {/* Adresse */}
            <Stack direction="row" spacing={1.5}>
              <TextField
                fullWidth
                name="street"
                color="secondary"
                placeholder="Rue"
                value={formData.street}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                name="number"
                color="secondary"
                placeholder="Numéro"
                value={formData.number}
                onChange={handleChange}
              />
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <TextField
                fullWidth
                name="zipCode"
                color="secondary"
                placeholder="Code Postal"
                value={formData.zipCode}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                name="city"
                color="secondary"
                placeholder="Ville"
                value={formData.city}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                name="country"
                placeholder="Pays"
                color="secondary"
                value="Belgique"
                aria-readonly
              />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              {/* Téléphone */}
              <TextField
                fullWidth
                label="Numero de téléphone"
                color="secondary"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
              />

              {/* Email */}
              <TextField
                fullWidth
                label="Email"
                color="secondary"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                sx={{ backgroundColor: 'inherit' }}
              />
            </Stack>

            {/* Mot de passe */}
            <TextField
              fullWidth
              label="Mot de passe"
              color="secondary"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />

            {/* Bouton d'inscription */}
            <Box mt={2}>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                fullWidth
              >
                Créer le compte
              </Button>
              {error ? (
                <Alert severity="error">
                  <Typography sx={{ whiteSpace: 'pre-line' }}>
                    {errorMessage}
                  </Typography>
                </Alert>
              ) : (
                <></>
              )}
            </Box>
          </Stack>
        </form>
      </Box>
    </>
  );
};

export default RegisterPage;
