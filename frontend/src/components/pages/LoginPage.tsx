import { useState, SyntheticEvent, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  useTheme,
} from '@mui/material';
import { AuthenticatedUser, UserContextType } from '../../types/types';
import { UserContext } from '../../contexts/UserContext';
import './index.css';
import { getAuthenticatedUser } from '../../utils/session';

const LoginPage = () => {
  const { loginUser }: UserContextType = useContext(UserContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [error, setError] = useState('');
  const theme = useTheme();

  useEffect(() => {
    const savedUser = getAuthenticatedUser();
    if (savedUser) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setEmailError('');
    setPasswordError('');
    setError('');
    try {
      const authenticatedUser: AuthenticatedUser = await loginUser(
        { email, password },
        rememberMe,
      );
      if (authenticatedUser?.role === 'volunteer') {
        console.log('volunteer');
        navigate('/volunteer');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('LoginPage::error: ', err);
      if (err instanceof Error) {
        if (err.message.includes('User not found')) {
          setEmailError("Cet email n'existe pas. Veuillez créer un compte.");
          setEmail(''); // Effacer le champ email
          setPassword(''); // Effacer le champ mot de passe
        } else if (err.message.includes('Password incorrect')) {
          setPasswordError('Mot de passe incorrect.');
          setPassword(''); // Effacer le champ mot de passe
        } else {
          setError('Une erreur est survenue. Veuillez réessayer.');
        }
      }
    }
  };

  const handleEmailInputChange = (e: SyntheticEvent) => {
    const input = e.target as HTMLInputElement;
    setEmail(input.value);
  };

  const handlePasswordChange = (e: SyntheticEvent) => {
    const input = e.target as HTMLInputElement;
    setPassword(input.value);
  };

  const handleRememberMechange = (e: SyntheticEvent) => {
    const input = e.target as HTMLInputElement;
    setRememberMe(input.checked);
  };

  return (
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
      <h1>Connectez un utilisateur</h1>
      <form onSubmit={handleSubmit}>
        <Box sx={{ marginBottom: 2 }}>
          <TextField
            fullWidth
            id="email"
            name="email"
            label="email"
            variant="outlined"
            value={email}
            onChange={handleEmailInputChange}
            required
            color="secondary"
            sx={{
              input: { color: theme.palette.secondary.contrastText },
            }}
          />
          {emailError && (
            <Box
              sx={{ color: 'red', fontSize: '0.875rem', marginTop: '0.5rem' }}
            >
              {emailError}
            </Box>
          )}
        </Box>
        <Box sx={{ marginBottom: 2 }}>
          <TextField
            fullWidth
            id="password"
            name="password"
            label="Mot de passe"
            variant="outlined"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            required
            color="secondary"
            sx={{
              input: { color: theme.palette.secondary.contrastText },
            }}
          />
          {passwordError && (
            <Box
              sx={{ color: 'red', fontSize: '0.875rem', marginTop: '0.5rem' }}
            >
              {passwordError}
            </Box>
          )}
        </Box>
        {error && (
          <Box sx={{ color: 'red', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            {error}
          </Box>
        )}
        <FormControlLabel
          control={
            <Checkbox
              checked={rememberMe}
              onChange={handleRememberMechange}
              color="secondary"
            />
          }
          label="Se souvenir de moi"
        />
        <Button type="submit" variant="contained" color="secondary">
          S'authentifier
        </Button>
      </form>
    </Box>
  );
};

export default LoginPage;
