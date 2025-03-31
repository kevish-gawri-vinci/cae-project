import { BatchProposal } from '../types/types';

const API_BASE_URL = 'http://localhost:3000/batches';

export const createBatch = async (data: BatchProposal, token: string) => {
  console.log('Creating a batch ', data);
  const formData = new FormData();
  if (data.photoFile) {
    formData.append('photoFile', data.photoFile);
  }
  formData.append(
    'details',
    new Blob([JSON.stringify(data)], {
      type: 'application/json',
    }),
  );
  formData.forEach((e) => {
    console.log(e);
  });

  try {
    const response = await fetch(`${API_BASE_URL}/new`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const res = await response.json();
      if (response.status === 400) {
        const invalidFields = Array.from(res);
        throw new Error('Champs invalides : ' + invalidFields);
      }
      throw new Error(res);
    }
  } catch (error) {
    console.error('Erreur while adding a batch', typeof error);
    throw error;
  }
};

export const fetchProductsByName = async (name: string, token: string) => {
  const apiUrl = 'http://localhost:3000/products/search';
  const encodedName = encodeURI(name);
  try {
    const response = await fetch(`${apiUrl}?name=${encodedName}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des lots:', error);
    throw error;
  }
};
