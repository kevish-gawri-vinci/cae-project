import { useState, ChangeEvent, FormEvent, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Alert,
  TextField,
  Typography,
  Stack,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import './index.css';
import { UserContext } from '../../contexts/UserContext';
import { AlertContext } from '../../contexts/AlertContext';

const RegisterProducerPage = () => {
  const navigate = useNavigate();
  const { registerNewProducer } = useContext(UserContext);
  const { showSuccessMessage } = useContext(AlertContext);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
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
    companyName: '',
  });

  const validatePassword = (password: string): boolean => {
    const minLength = 8;
    if (password.length < minLength) {
      setPasswordError(
        `Le mot de passe doit contenir au moins ${minLength} caractères`,
      );
      return false;
    }
    if (!/[A-Z]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins une lettre majuscule',
      );
      return false;
    }
    if (!/[a-z]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins une lettre minuscule',
      );
      return false;
    }
    if (!/[0-9]/.test(password)) {
      setPasswordError('Le mot de passe doit contenir au moins un chiffre');
      return false;
    }
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
      setPasswordError(
        'Le mot de passe doit contenir au moins un caractère spécial',
      );
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateNoInt = (value: string, fieldName: string): boolean => {
    if (/\d/.test(value)) {
      setFieldErrors({
        [fieldName]: 'Ce champ ne doit pas contenir de chiffres.',
      });
      return false;
    }
    setFieldErrors({ [fieldName]: '' });
    return true;
  };

  const handleConfirmPassword = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    if (name) {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (
      [
        'lastName',
        'firstName',
        'city',
        'country',
        'title',
        'companyName',
      ].includes(name)
    ) {
      validateNoInt(value, name);
    }

    setFormData({ ...formData, [name]: value });

    if (name === 'password') {
      validatePassword(value);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log('handleSubmit appelé');
    setError(false);

    const newErrorFields: { [key: string]: boolean } = {};
    Object.keys(formData).forEach((key) => {
      if (formData[key as keyof typeof formData].length === 0) {
        if (key != 'letterbox') {
          newErrorFields[key] = true;
        }
      }
    });

    const confirmPasswordError = formData.password !== confirmPassword;
    if (confirmPasswordError) {
      newErrorFields.password = true;
      setPasswordError('Les mots de passe ne correspondent pas');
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

    const address = `${formData.street} ${formData.number + formData.letterbox}, ${formData.zipCode} ${formData.city}, ${formData.country}`;
    const userData = {
      title: formData.title,
      lastName: formData.lastName,
      firstName: formData.firstName,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      password: formData.password,
      address,
      companyName: formData.companyName,
    };

    console.log('Utilisateur enregistré:', userData);
    try {
      await registerNewProducer(userData);
      showSuccessMessage('Producteur crée avec succès');
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error("Erreur lors de l'inscription :", error);
      setError(true);
      setErrorMessage(String(error));
    }
  };

  return (
    <>
      <Box
        sx={{
          margin: 'auto',
          padding: 3,
          width: { xs: '100%', sm: '60%' },
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'primary.light',
          borderRadius: 4,
          boxShadow: 2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Enregistrez un nouveau producteur
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={1.5}>
            {/* Civilité */}
            <Stack direction="row" spacing={1.5}>
              <FormControl
                fullWidth
                color="secondary"
                error={errorFields.title}
              >
                <InputLabel id="title-label">Civilité</InputLabel>
                <Select
                  labelId="title-label"
                  id="title"
                  name="title"
                  value={formData.title}
                  data-testid="title"
                  label="Civilité"
                  onChange={handleSelectChange}
                >
                  <MenuItem value="Monsieur">Monsieur</MenuItem>
                  <MenuItem value="Madame">Madame</MenuItem>
                  <MenuItem value="Autre">Autre</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Nom de l'entreprise"
                color="secondary"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                error={errorFields.companyName}
              />
            </Stack>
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
                name="passwordConfirmation"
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
              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  <Typography sx={{ whiteSpace: 'pre-line' }}>
                    {errorMessage}
                  </Typography>
                </Alert>
              )}
            </Box>
          </Stack>
        </form>
      </Box>
    </>
  );
};

export default RegisterProducerPage;
