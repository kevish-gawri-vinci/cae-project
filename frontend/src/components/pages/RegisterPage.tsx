import { useState, ChangeEvent, FormEvent, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography } from '@mui/material';
import { UserContextType } from '../../types';
import { UserContext } from '../../contexts/UserContext';
import './index.css';

const RegisterPage = () => {
  const { registerUser }: UserContextType = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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

    // Concaténation des champs en une seule adresse
    const adress = `${formData.street} ${formData.number} ${formData.zipCode} ${formData.city}`;

    // Création d'un nouvel objet avec l'adresse fusionnée
    const userData = {
      ...formData,
      adress, // Ajout de l'adresse concaténée
    };

    console.log('Utilisateur enregistré:', userData);

    try {
      await registerUser(userData);
      navigate('/login'); // Redirection si l'inscription est réussie
    } catch (error) {
      console.error("Erreur lors de l'inscription :", error);
    }
  };

  return (
    <Box
      sx={{
        margin: 2,
        padding: 3,
        backgroundColor: 'secondary.light',
        borderRadius: 4,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Ajoutez un utilisateur
      </Typography>
      <form onSubmit={handleSubmit}>
        {/* Nom */}
        <Typography variant="body1" fontWeight="bold">
          <i>Nom</i>
        </Typography>
        <TextField
          fullWidth
          name="lastName"
          label="nom"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        {/* Prénom */}
        <Typography variant="body1" fontWeight="bold">
          <i>Prénom</i>
        </Typography>
        <TextField
          fullWidth
          name="firstName"
          label="prénom"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        {/* Adresse */}
        <Typography variant="body1" fontWeight="bold">
          <i>Adresse</i>
        </Typography>
        <TextField
          fullWidth
          name="street"
          label="rue"
          placeholder="Rue"
          value={formData.street}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          name="number"
          label="numéro"
          placeholder="Numéro"
          value={formData.number}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          name="zipCode"
          label="code postal"
          placeholder="Code Postal"
          value={formData.zipCode}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          name="city"
          label="ville"
          placeholder="Ville"
          value={formData.city}
          onChange={handleChange}
          required
        />

        {/* Téléphone */}
        <Typography variant="body1" fontWeight="bold">
          <i>Numéro de téléphone</i>
        </Typography>
        <TextField
          fullWidth
          name="phoneNumber"
          label="numéro de téléphone"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <Typography variant="body1" fontWeight="bold">
          <i>Adresse mail</i>
        </Typography>
        <TextField
          fullWidth
          type="email"
          name="email"
          label="adresse mail"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Mot de passe */}
        <Typography variant="body1" fontWeight="bold">
          <i>Mot de passe</i>
        </Typography>
        <TextField
          fullWidth
          type="password"
          name="password"
          label="mot de passe"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {/* Bouton d'inscription */}
        <Box mt={2}>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Créer le compte
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default RegisterPage;
