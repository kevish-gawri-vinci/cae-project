import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import { AlertContext } from '../contexts/AlertContext';
import { Box, CircularProgress } from '@mui/material';

interface ProtectedRouteProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export const ProtectedRoute = ({
  allowedRoles,
  children,
}: ProtectedRouteProps) => {
  const { authenticatedUser, isReady } = useContext(UserContext);
  const navigate = useNavigate();
  const { showErrorMessage } = useContext(AlertContext);

  useEffect(() => {
    if (!isReady) return;

    if (!authenticatedUser) {
      showErrorMessage('Vous devez vous connecter pour accéder cette page');
      navigate('/login');
    } else if (!allowedRoles.includes(authenticatedUser.role)) {
      showErrorMessage("Vous n'êtes pas autorisé à accéder cette ressource");
      navigate('/');
    }
  }, [authenticatedUser, allowedRoles, isReady, navigate, showErrorMessage]);

  if (!isReady) {
    return (
      <Box sx={{ display: 'flex' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!authenticatedUser || !allowedRoles.includes(authenticatedUser.role)) {
    return null;
  }

  return <>{children}</>;
};
