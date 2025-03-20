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
  const [errorFields, setErrorFields] = useState<{ [key: string]: boolean }>(
    {},
  );
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  const [formData, setFormData] = useState({
    title: '',
    lastName: '',
    firstName: '',
    street: '',
    number: '',
    letterbox: '',
    zipCode: '',
    city: '',
    country: 'Belgique',
    phoneNumber: '',
    email: '',
    password: '',
  });

  // Fonction pour vérifier si le mot de passe est valide
  const validatePassword = (password: string): boolean => {
    // Vérifier la longueur minimale
    if (password.length < 8) {
      setPasswordError('Le mot de passe doit contenir au moins 8 caractères.');
      return false;
    }

    // Vérifier s'il y a une majuscule
    if (!/[A-Z]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins une lettre majuscule.',
      );
      return false;
    }

    // Vérifier s'il y a une minuscule
    if (!/[a-z]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins une lettre minuscule.',
      );
      return false;
    }

    // Vérifier s'il y a un chiffre
    if (!/[0-9]/.test(password)) {
      setPasswordError('Le mot de passe doit contenir au moins un chiffre.');
      return false;
    }

    // Vérifier s'il y a un caractère spécial
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins un caractère spécial.',
      );
      return false;
    }

    // Si tout est bon
    setPasswordError('');
    return true;
  };

  // Fonction pour vérifier qu'un champ ne contient pas de chiffres
  const validateNoDigits = (value: string, fieldName: string): boolean => {
    // Chercher si des chiffres sont présents
    const hasDigits = /\d/.test(value);

    // Si oui, afficher l'erreur
    if (hasDigits) {
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: 'Ce champ ne doit pas contenir de chiffres.',
      }));
      return false;
    }

    // Si non, tout va bien
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: '',
    }));
    return true;
  };

  const handleConfirmPassword = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (['lastName', 'firstName', 'city', 'country'].includes(name)) {
      validateNoDigits(value, name);
    }

    setFormData({ ...formData, [name]: value });

    if (name === 'password') {
      validatePassword(value);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(false);

    // Marquer les champs vides comme ayant une erreur
    const newErrorFields: { [key: string]: boolean } = {};
    Object.keys(formData).forEach((key) => {
      if (formData[key as keyof typeof formData].length === 0) {
        newErrorFields[key] = true;
      }
    });

    // Vérifier que les noms, prénoms, ville et pays n'ont pas de chiffres
    let hasFieldErrors = false;
    const fieldsToCheck = ['lastName', 'firstName', 'city', 'country'];
    fieldsToCheck.forEach((field) => {
      const value = formData[field as keyof typeof formData];
      // Si le champ contient des chiffres
      if (value && !validateNoDigits(value, field)) {
        newErrorFields[field] = true;
        hasFieldErrors = true;
      }
    });

    // Si des erreurs sont trouvées, afficher les erreurs et arrêter
    if (hasFieldErrors) {
      setErrorFields(newErrorFields);
      return;
    }

    const confirmPasswordError = formData.password !== confirmPassword;
    if (confirmPasswordError) {
      newErrorFields.password = true;
      setPasswordError('Les mots de passe ne correspondent pas.');
      setErrorFields(newErrorFields);
      return;
    }

    const isPasswordValid = validatePassword(formData.password);
    if (!isPasswordValid) {
      newErrorFields.password = true;
      setErrorFields(newErrorFields);
      return;
    }

    if (Object.values(newErrorFields).some((val) => val)) {
      setErrorFields(newErrorFields);
      return;
    }

    const address = `${formData.street} ${formData.number}+${formData.letterbox}, ${formData.zipCode} ${formData.city}, ${formData.country}`;

    const userData = {
      ...formData,
      address,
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
              error={errorFields.title}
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
                error={errorFields.lastName || Boolean(fieldErrors.lastName)}
                helperText={fieldErrors.lastName}
              />

              {/* Prénom */}
              <TextField
                fullWidth
                label="Prénom"
                color="secondary"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={errorFields.firstName || Boolean(fieldErrors.firstName)}
                helperText={fieldErrors.firstName}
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
                error={errorFields.street}
              />
              <TextField
                fullWidth
                name="number"
                color="secondary"
                placeholder="Numéro"
                value={formData.number}
                onChange={handleChange}
                error={errorFields.number}
              />
              <TextField
                fullWidth
                name="letterbox"
                color="secondary"
                placeholder="Boîte"
                value={formData.letterbox}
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
                error={errorFields.zipCode}
              />
              <TextField
                fullWidth
                name="city"
                color="secondary"
                placeholder="Ville"
                value={formData.city}
                onChange={handleChange}
                error={errorFields.city || Boolean(fieldErrors.city)}
                helperText={fieldErrors.city}
              />
              <TextField
                fullWidth
                name="country"
                placeholder="Pays"
                color="secondary"
                value={formData.country}
                onChange={handleChange}
                error={errorFields.country || Boolean(fieldErrors.country)}
                helperText={fieldErrors.country}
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
                error={errorFields.phoneNumber}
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
                error={errorFields.email}
                sx={{ backgroundColor: 'inherit' }}
              />
            </Stack>
            <Stack direction="row" spacing={1.5}>
              {/* Mot de passe */}
              <TextField
                fullWidth
                label="Mot de passe"
                color="secondary"
                type="password"
                name="password"
                value={formData.password}
                error={errorFields.password || passwordError !== ''}
                onChange={handleChange}
                helperText={passwordError}
              />
              {/* Confirmation du mot de passe */}
              <TextField
                fullWidth
                label="Confirmez le mot de passe"
                color="secondary"
                type="password"
                value={confirmPassword}
                error={errorFields.password || passwordError !== ''}
                onChange={handleConfirmPassword}
              />
            </Stack>

            {/* Informations sur les critères de mot de passe */}
            <Typography variant="caption" color="text.secondary">
              Le mot de passe doit contenir au moins 8 caractères, une
              majuscule, une minuscule, un chiffre et un caractère spécial.
            </Typography>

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
