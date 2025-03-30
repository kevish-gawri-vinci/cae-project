import React, { useState, useContext } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';

interface PasswordFormProps {
  onSubmit: (
    email: string,
    currentPassword: string,
    newPassword: string,
  ) => void;
}

const PasswordForm = ({ onSubmit }: PasswordFormProps) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext); // Access authenticatedUser from context
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  // Validate password criteria
  const validatePassword = (password: string): boolean => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

    if (password.length < minLength) {
      setError(
        `Le mot de passe doit contenir au moins ${minLength} caractères`,
      );
      return false;
    }

    if (!hasUpperCase) {
      setError('Le mot de passe doit contenir au moins une lettre majuscule');
      return false;
    }

    if (!hasLowerCase) {
      setError('Le mot de passe doit contenir au moins une lettre minuscule');
      return false;
    }

    if (!hasNumber) {
      setError('Le mot de passe doit contenir au moins un chiffre');
      return false;
    }

    if (!hasSpecialChar) {
      setError('Le mot de passe doit contenir au moins un caractère spécial');
      return false;
    }

    setError('');
    return true;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!authenticatedUser) {
      setError('Utilisateur non authentifié');
      return;
    }

    // Validate the new password
    if (!validatePassword(newPassword)) {
      return;
    }

    // Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    // If all validations pass, call onSubmit
    onSubmit(authenticatedUser.email, currentPassword, newPassword);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Typography color="error">{error}</Typography>}

      <TextField
        label="Mot de passe actuel"
        type="password"
        fullWidth
        margin="normal"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        required
        data-testid="current-password"
      />

      <TextField
        label="Nouveau mot de passe"
        type="password"
        fullWidth
        margin="normal"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        required
        data-testid="new-password"
      />

      <TextField
        label="Confirmer le nouveau mot de passe"
        type="password"
        fullWidth
        margin="normal"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        data-testid="confirm-password"
      />

      <Button type="submit" variant="contained" fullWidth>
        Modifier le mot de passe
      </Button>
    </Box>
  );
};

export default PasswordForm;
