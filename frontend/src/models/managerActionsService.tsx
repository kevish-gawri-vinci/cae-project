import { User, NewProducer } from '../types/types';

const API_BASE_URL = '/api';

export const registerNewManagerService = async (
  newUser: User,
  token: string,
) => {
  console.log('RegisterUser utilisé');
  try {
    const response = await fetch(`${API_BASE_URL}/auths/register/manager`, {
      method: 'POST',
      body: JSON.stringify(newUser),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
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

export const registerNewProducerService = async (
  newUser: NewProducer,
  token: string,
) => {
  console.log('RegisterUser utilisé');
  try {
    const response = await fetch(`${API_BASE_URL}/auths/register/producer`, {
      method: 'POST',
      body: JSON.stringify(newUser),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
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
