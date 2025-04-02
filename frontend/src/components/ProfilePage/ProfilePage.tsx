import { useState, useEffect, useContext } from 'react';
import {
  Container,
  Paper,
  CircularProgress,
  Box,
  Typography,
  Button,
  styled,
} from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import PasswordForm from './PasswordForm';
import { changePassword } from '../../models/userServices';

const OutlinedButton = styled(Button)(({ theme }) => ({
  borderRadius: 20,
  borderColor: theme.palette.text.primary,
  color: theme.palette.text.primary,
  textTransform: 'none',
  padding: '6px 16px',
}));

const ProfilePage = () => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  useEffect(() => {
    setLoading(false);
    const time = setTimeout(() => {
      setLoading(false);
      if (!authenticatedUser) {
        setError('Vous n’êtes pas connecté');
      }
    }, 1000);
    return () => {
      clearTimeout(time);
    };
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
    currentPassword: string,
    newPassword: string,
  ) => {
    if (!authenticatedUser) return;

    try {
      await changePassword(currentPassword, newPassword, authenticatedUser);
      alert('Mot de passe changé avec succès');
      setShowPasswordForm(false);
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      alert(
        'echec lors du changement de mot de passe: ' + (error as Error).message,
      );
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

      {showPasswordForm && (
        <Paper elevation={0} sx={{ p: 3, mt: 4 }}>
          {authenticatedUser && (
            <>
              <PasswordForm onSubmit={handleChangePassword} />
            </>
          )}
        </Paper>
      )}
    </Container>
  );
};

export default ProfilePage;
