import { User, AuthenticatedUser, Profile } from '../types/types';

const API_BASE_URL = 'http://localhost:3000/auths';
const apiBaseUrlUsers = 'http://localhost:3000/users';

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
  try {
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
  } catch (err) {
    console.error('registerUser::error:', err);
    throw err;
  }
};

export const loginUserService = async (
  user: User,
): Promise<AuthenticatedUser> => {
  console.log('loginUser utilisé');

  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    body: JSON.stringify(user),
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorMessage = await response.text();
    console.error('loginUser::errorMessage:', errorMessage);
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

// voir avec kevish email dans le body?
export const changePasswordService = async (
  currentPassword: string,
  newPassword: string,
  token: string,
) => {
  try {
    const response = await fetch(`${apiBaseUrlUsers}/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (!response.ok) throw new Error(await response.text());
  } catch (error) {
    console.error('Erreur lors du changement de mot de passe:', error);
    throw error;
  }
};

export const getProfileService = async (token: string): Promise<Profile> => {
  // modifier apiurl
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
