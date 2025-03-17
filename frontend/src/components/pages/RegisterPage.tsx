/* eslint-disable no-fallthrough */
import { useState, ChangeEvent, FormEvent, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Alert, TextField, Typography, Backdrop, Select, MenuItem, SelectChangeEvent, CircularProgress } from "@mui/material";
import { UserContextType } from "../../types";
import { UserContext } from "../../contexts/UserContext";
import "./index.css";

const RegisterPage = () => {
  const { registerUser }: UserContextType = useContext(UserContext);
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    lastName: "",
    firstName: "",
    street: "",
    number: "",
    zipCode: "",
    city: "",
    phoneNumber: "",
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelect = (e: SelectChangeEvent) => {
    const tmp = formData;
    console.log(e.target.value);
    tmp.title = e.target.value;
    setFormData({ ...formData, ['title']: e.target.value });
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(false)

    // Check of all fields

    const emptyFields = [];
    if (formData.title.length == 0) emptyFields.push('Civilité')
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
      console.log(emptyFieldError)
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
  
    console.log("Utilisateur enregistré:", userData);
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
        backgroundColor: "secondary.light",
        borderRadius: 4,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Ajoutez un utilisateur
      </Typography>
      <form onSubmit={handleSubmit}>
        <Typography variant="body1" fontWeight="bold">
          <i>Civilité</i>
        <Select
          labelId="select-title-register"
          id="select-title-register"
          label="Title"
          defaultValue={formData.title}
          fullWidth
          name="title"
          value={formData.title}
          onChange={handleSelect}
        >
          <MenuItem value="mister">Monsieur</MenuItem>
          <MenuItem value="madam">Madame</MenuItem>
          <MenuItem value="other">Autre</MenuItem>
        </Select>
        </Typography>
        {/* Nom */}
        <Typography variant="body1" fontWeight="bold">
          <i>Nom</i>
        </Typography>
        <TextField fullWidth name="lastName" value={formData.lastName} onChange={handleChange} />

        {/* Prénom */}
        <Typography variant="body1" fontWeight="bold">
          <i>Prénom</i>
        </Typography>
        <TextField fullWidth name="firstName" value={formData.firstName} onChange={handleChange} />

        {/* Adresse */}
        <Typography variant="body1" fontWeight="bold">
          <i>Adresse</i>
        </Typography>
        <TextField fullWidth name="street" placeholder="Rue" value={formData.street} onChange={handleChange} />
        <TextField fullWidth name="number" placeholder="Numéro" value={formData.number} onChange={handleChange} />
        <TextField fullWidth name="zipCode" placeholder="Code Postal" value={formData.zipCode} onChange={handleChange} />
        <TextField fullWidth name="city" placeholder="Ville" value={formData.city} onChange={handleChange} />
	      <TextField fullWidth name="city" placeholder="Pays" value="Belgique" aria-readonly/>

        {/* Téléphone */}
        <Typography variant="body1" fontWeight="bold">
          <i>Numéro de téléphone</i>
        </Typography>
        <TextField fullWidth name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />

        {/* Email */}
        <Typography variant="body1" fontWeight="bold">
          <i>Adresse mail</i>
        </Typography>
        <TextField fullWidth type="email" name="email" value={formData.email} onChange={handleChange} sx={{ backgroundColor: "inherit" }} />

        {/* Mot de passe */}
        <Typography variant="body1" fontWeight="bold">
          <i>Mot de passe</i>
        </Typography>
        <TextField fullWidth type="password" name="password" value={formData.password} onChange={handleChange} />

        {/* Bouton d'inscription */}
        <Box mt={2}>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Créer le compte
          </Button>
          {error ? <Alert severity="error"><Typography sx={{ whiteSpace: 'pre-line' }}>
            {errorMessage}
          </Typography></Alert> : <></>}
        </Box>
      </form>
    </Box></>
      
  );
};

export default RegisterPage;


