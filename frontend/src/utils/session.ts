import { AuthenticatedUser, MaybeAuthenticatedUser } from '../types/types';

const storeAuthenticatedUser = (
  authenticatedUser: AuthenticatedUser,
  rememberMe: boolean,
) => {
  if (rememberMe) {
    sessionStorage.setItem(
      'authenticatedUser',
      JSON.stringify(authenticatedUser),
    );
  } else {
    sessionStorage.removeItem('authenticatedUser');
  }
};

const getAuthenticatedUser = (): MaybeAuthenticatedUser => {
  const authenticatedUser =
    sessionStorage.getItem('authenticatedUser') ||
    localStorage.getItem('authenticatedUser');

  if (!authenticatedUser) return undefined;

  return JSON.parse(authenticatedUser);
};

const clearAuthenticatedUser = () => {
  sessionStorage.removeItem('authenticatedUser');
  localStorage.removeItem('authenticatedUser');
};

export { storeAuthenticatedUser, getAuthenticatedUser, clearAuthenticatedUser };
