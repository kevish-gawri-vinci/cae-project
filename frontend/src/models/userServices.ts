import { User, AuthenticatedUser, Profile } from '../types/types';

const API_BASE_URL = '/api/auths';
const apiBaseUrlUsers = '/api/user';

export const refreshTokenService = async (token: string) => {
  const response = await fetch(`${apiBaseUrlUsers}/me`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error('Token invalide ou expiré');

  const authenticatedUser = await response.json();
  return authenticatedUser;
};

export const registerUserService = async (newUser: User) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    body: JSON.stringify(newUser),
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    if (response.status == 409) {
      throw new Error(
        `${response.status} : Un compte avec cette adresse email existe déjà`,
      );
    }
    throw new Error(`${response.status} : ${response.statusText}`);
  }
};

export const loginUserService = async (
  user: User,
): Promise<AuthenticatedUser> => {

  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    body: JSON.stringify(user),
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'Utilisateur non trouvé'
        : response.status === 401
          ? 'Mot de passe incorrect'
          : 'Erreur inconnue',
    );
  }
  const authenticatedUser = await response.json();
  return authenticatedUser;
};

export const changePasswordService = async (
  currentPassword: string,
  newPassword: string,
  token: string,
) => {
  const response = await fetch(`${apiBaseUrlUsers}/change-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ currentPassword, newPassword }),
  });

  if (!response.ok) throw new Error(await response.text());
};

export const getProfileService = async (token: string): Promise<Profile> => {
  const response = await fetch(`${apiBaseUrlUsers}/profile`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(await response.text());

  const profile = await response.json();
  return profile;
};
