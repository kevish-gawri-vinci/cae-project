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
import { UserContextType, Profile } from '../../types/types';
import PasswordForm from '../ProfilePage/PasswordForm';

const OutlinedButton = styled(Button)(({ theme }) => ({
  borderRadius: 20,
  borderColor: theme.palette.text.primary,
  color: theme.palette.text.primary,
  textTransform: 'none',
  padding: '6px 16px',
}));

const ProfilePage = () => {
  const { authenticatedUser, changePassword, isReady, getProfile } =
    useContext<UserContextType>(UserContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [user, setUser] = useState<Profile | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = await getProfile();
        setUser(user);
        setLoading(false);
      } catch (err) {
        console.error('Erreur lors de la récupération du profil:', err);
        setError('Erreur lors de la récupération du profil');
        setLoading(false);
      }
    };

    if (authenticatedUser) {
      fetchProfile();
    }
  }, [getProfile, authenticatedUser]);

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

  // if (error) {
  //   return (
  //     <Container maxWidth="sm">
  //       <Typography color="error" align="center">
  //         {error}
  //       </Typography>
  //     </Container>
  //   );
  // }

  const handleChangePassword = async (
    currentPassword: string,
    newPassword: string,
  ) => {
    if (!authenticatedUser) return;

    try {
      await changePassword(currentPassword, newPassword);
      setShowPasswordForm(false);
      setSuccessMessage('Mot de passe changé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      setError(
        'Echec lors du changement de mot de passe : ' +
          JSON.stringify(
            JSON.parse((error as Error).message)
              .message.split(': ')[1]
              .replace('. Cause', '') || '',
          ),
      );
    }
  };

  if (!authenticatedUser) {
    return (
      <Container maxWidth="sm">
        <Typography align="center">
          Vous devez être connecté pour accéder à cette page.
        </Typography>
      </Container>
    );
  }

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
            <>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.address}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.phoneNumber}
              </Typography>
            </>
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
          {error.length == 0 ? <></> : <Alert severity='error'>{error}</Alert>}
        </Paper>
      )}
    </Container>
  );
};

export default ProfilePage;
