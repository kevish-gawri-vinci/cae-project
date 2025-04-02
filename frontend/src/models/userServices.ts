import {
  User,
  AuthenticatedUser,
  MaybeAuthenticatedUser,
} from '../types/types';
import {
  clearAuthenticatedUser,
  storeAuthenticatedUser,
  getAuthenticatedUser,
} from '../utils/session';

const API_BASE_URL = 'http://localhost:3000/auths';
const apiBaseUrlUsers = 'http://localhost:3000/users';

export const fetchUserProfile = async (
  token: string,
  setAuthenticatedUser: (user: AuthenticatedUser | undefined) => void,
  clearUser: () => void,
) => {
  try {
    const response = await fetch(`${apiBaseUrlUsers}/profile`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error('Échec de la récupération du profil');

    const userProfile = await response.json();
    setAuthenticatedUser(userProfile);
  } catch (error) {
    console.error('fetchUserProfile::error:', error);
    clearUser();
  }
};

export const refreshToken = async (
  setAuthenticatedUser: (user: AuthenticatedUser | undefined) => void,
  _clearUser: () => void,
  fetchUserProfile: (token: string) => void,
  navigate: (path: string) => void,
) => {
  console.log('refreshToken::start');
  const storedUser = getAuthenticatedUser();
  if (!storedUser) {
    console.log('refreshToken::no user found in localStorage');
    return;
  }

  try {
    const response = await fetch(`${apiBaseUrlUsers}/me`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${storedUser.token}`,
      },
    });

    if (!response.ok) throw new Error('Token invalide ou expiré');

    const authenticatedUser = await response.json();

    setAuthenticatedUser(authenticatedUser);
    storeAuthenticatedUser(authenticatedUser, true);

    fetchUserProfile(authenticatedUser.token);
  } catch (err) {
    console.error('refreshToken::error:', err);
    clearAuthenticatedUser();
    _clearUser();
    navigate('/login');
  }
};

export const registerUser = async (newUser: User) => {
  console.log('RegisterUser utilisé');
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

export const loginUser = async (
  user: User,
  rememberMe: boolean,
  setAuthenticatedUser: (user: AuthenticatedUser) => void,
): Promise<AuthenticatedUser> => {
  console.log('loginUser utilisé');
  try {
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

    const authenticatedUser: AuthenticatedUser = await response.json();
    setAuthenticatedUser(authenticatedUser);
    rememberMe
      ? storeAuthenticatedUser(authenticatedUser, rememberMe)
      : localStorage.removeItem('authenticatedUser');

    sessionStorage.setItem(
      'authenticatedUser',
      JSON.stringify(authenticatedUser),
    );
    return authenticatedUser;
  } catch (error) {
    console.error('loginUser::error:', error);
    throw error;
  }
};

export const changePassword = async (
  email: string,
  currentPassword: string,
  newPassword: string,
  authenticatedUser: MaybeAuthenticatedUser,
) => {
  if (!authenticatedUser) throw new Error('Utilisateur non authentifié');

  try {
    const response = await fetch(`${apiBaseUrlUsers}/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authenticatedUser.token}`,
      },
      body: JSON.stringify({ email, currentPassword, newPassword }),
    });

    if (!response.ok) throw new Error(await response.text());
  } catch (error) {
    console.error('Erreur lors du changement de mot de passe:', error);
    throw error;
  }
};

export const clearUser = (
  setAuthenticatedUser: (user: MaybeAuthenticatedUser) => void,
) => {
  clearAuthenticatedUser();
  setAuthenticatedUser(undefined);
};
