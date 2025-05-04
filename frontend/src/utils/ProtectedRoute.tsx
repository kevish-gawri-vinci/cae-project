import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import { AlertContext } from '../contexts/AlertContext';

interface ProtectedRouteProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export const ProtectedRoute = ({
  allowedRoles,
  children,
}: ProtectedRouteProps) => {
  const { authenticatedUser } = useContext(UserContext);
  const navigate = useNavigate();
  const { showErrorMessage } = useContext(AlertContext);

  if (!authenticatedUser) {
    showErrorMessage('Vous devez vous connecter pour accéder cette page');
    navigate('/login');
    return;
  }

  if (!allowedRoles.includes(authenticatedUser.role)) {
    showErrorMessage("Vous n'êtes pas autorisé à accéder cette ressource");
    navigate('/');
    return;
  }

  return <>{children}</>;
};
