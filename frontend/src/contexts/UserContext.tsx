import { createContext, useState, ReactNode, useEffect } from 'react';
import {
  MaybeAuthenticatedUser,
  UserContextType,
  User,
  AuthenticatedUser,
} from '../types';

import {
  clearAuthenticatedUser,
  storeAuthenticatedUser,
  getAuthenticatedUser,
} from '../utils/session';

import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:3000/auths';
const apiBaseUrlUsers = 'http://localhost:3000/users';

const defaultUserContext: UserContextType = {
  authenticatedUser: undefined,
  registerUser: async () => {},
  loginUser: async () => {},
  clearUser: () => {},
};

const UserContext = createContext<UserContextType>(defaultUserContext);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [authenticatedUser, setAuthenticatedUser] =
    useState<MaybeAuthenticatedUser>(undefined);

  const navigate = useNavigate();

  useEffect(() => {
    const refreshToken = async () => {
      console.log('refreshToken::start');
      const storedUser = getAuthenticatedUser();
      console.log('storedUser: ', storedUser);
      if (storedUser) {
        try {
          const options = {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${storedUser.token}`,
            },
          };
          console.log('token: ', storedUser.token);

          const response = await fetch(`${apiBaseUrlUsers}/me`, options);
          console.log('response: ', response);

          if (!response.ok) {
            throw new Error('token is invalid or expired');
          }

          const authenticatedUser = await response.json();
          setAuthenticatedUser(authenticatedUser);
          storeAuthenticatedUser(authenticatedUser);
        } catch (err) {
          console.error('refreshToken::error: ', err);
          clearAuthenticatedUser();
          navigate('/login');
        }
      } else {
        navigate('/');
        console.log('no user found in localStorage');
      }
    };
    refreshToken();
  }, [navigate]);

  const registerUser = async (newUser: User) => {
    try {
      const options = {
        method: 'POST',
        body: JSON.stringify(newUser),
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const response = await fetch(`${API_BASE_URL}/register`, options);
      console.log(response.statusText);
      if (!response.ok) {
        if (response.status == 409) {
          throw new Error(
            `${response.status} : Un compte avec cette adresse email existe déjà`,
          );
        }
        throw new Error(`${response.status} : ${response.statusText}`);
      }

      const statusCode = response.status;
      console.log('Status: ', statusCode);
    } catch (err) {
      console.error('registerUser::error: ', err);
      throw err;
    }
  };

  const loginUser = async (user: User, rememberMe: boolean) => {
    try {
      console.log('donnee envoyer: ', user);

      const options = {
        method: 'POST',
        body: JSON.stringify(user),
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const response = await fetch(`${API_BASE_URL}/login`, options);

      if (!response.ok) {
        const errorMessage = await response.text();
        console.error('loginUser::errorMessage: ', errorMessage);
        if (response.status === 404) {
          throw new Error('User not found');
        } else if (response.status === 401) {
          throw new Error('Password incorrect');
        } else {
          throw new Error('Une erreur est survenue. Veuillez réessayer.');
        }
      }

      const authenticatedUser: AuthenticatedUser = await response.json();
      console.log('authenticatedUser: ', authenticatedUser);

      setAuthenticatedUser(authenticatedUser);
      if (rememberMe) {
        storeAuthenticatedUser(authenticatedUser);
      } else {
        localStorage.removeItem('authenticatedUser');
      }
    } catch (error) {
      console.error('loginUser::error: ', error);
      throw error;
    }
  };

  const clearUser = () => {
    clearAuthenticatedUser();
    setAuthenticatedUser(undefined);
  };

  const myContext: UserContextType = {
    authenticatedUser,
    registerUser,
    loginUser,
    clearUser,
  };

  return (
    <UserContext.Provider value={myContext}>{children}</UserContext.Provider>
  );
};

export { UserContext, UserContextProvider };
