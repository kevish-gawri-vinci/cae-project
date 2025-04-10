import { useState, useEffect, useContext } from 'react';
import {
  Container,
  Paper,
  CircularProgress,
  Box,
  Typography,
  Button,
  styled,
  Alert,
} from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import PasswordForm from './PasswordForm';

const OutlinedButton = styled(Button)(({ theme }) => ({
  borderRadius: 20,
  borderColor: theme.palette.text.primary,
  color: theme.palette.text.primary,
  textTransform: 'none',
  padding: '6px 16px',
}));

const ProfilePage = () => {
  const { authenticatedUser, changePassword } =
    useContext<UserContextType>(UserContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(''); // ✅ Ajout du message de succès

  useEffect(() => {
    if (!authenticatedUser) {
      setError('Utilisateur non authentifié.');
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [authenticatedUser]);

  if (loading) {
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

  if (error) {
    return (
      <Container maxWidth="sm">
        <Typography color="error" align="center">
          {error}
        </Typography>
      </Container>
    );
  }

  const handleChangePassword = async (
    email: string,
    currentPassword: string,
    newPassword: string,
  ) => {
    if (authenticatedUser) {
      await changePassword(email, currentPassword, newPassword);
      setShowPasswordForm(false);
      setSuccessMessage('Mot de passe changé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={0} sx={{ p: 3, mt: 4 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            mb: 2,
          }}
        >
          <Box sx={{ mb: { xs: 2, sm: 0 } }}>
            {authenticatedUser && (
              <>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  {authenticatedUser.firstName} {authenticatedUser.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {authenticatedUser.address}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {authenticatedUser.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {authenticatedUser.phoneNumber}
                </Typography>
              </>
            )}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <OutlinedButton
              variant="outlined"
              onClick={() => setShowPasswordForm(!showPasswordForm)}
            >
              Modifier le mot de passe
            </OutlinedButton>
          </Box>
        </Box>
      </Paper>

      {successMessage && (
        <Alert severity="success" sx={{ mt: 2 }} data-testid="success-alert">
          {successMessage}
        </Alert>
      )}

      {showPasswordForm && (
        <Paper elevation={0} sx={{ p: 3, mt: 4 }}>
          {authenticatedUser && (
            <PasswordForm onSubmit={handleChangePassword} />
          )}
        </Paper>
      )}
    </Container>
  );
};

export default ProfilePage;
