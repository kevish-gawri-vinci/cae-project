// import { Photo } from '../types/basketTypes';

import { Photo } from '../types/types';

const apiUrl = 'api/batches';

export const getMyBatches = async (token: string) => {
  try {
    const response = await fetch(`${apiUrl}/all`, {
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

export const getMyBatchesSoldOut = async (token: string) => {
  try {
    const response = await fetch(`${apiUrl}/past`, {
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

export const getMyBatchesAvalable = async (token: string) => {
  try {
    const response = await fetch(`${apiUrl}/active`, {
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
    console.error('Erreur lors de la récupération du lot:', error);
    throw error;
  }
};

export const getMyBatchesById = async (id: string, token: string) => {
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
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
    console.error('Erreur lors de la récupération du lot:', error);
    throw error;
  }
};

export const getAllImages = async (id: string) => {
  try {
    const response = await fetch(`${apiUrl}/${id}/photos`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${user?.token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des images:', error);
    throw error;
  }
};

export const uploadNewImage = async (id: number, image: File) => {
  const formData = new FormData();
  formData.append('file', image);
  formData.append('id', id.toString());

  try {
    const response = await fetch(`${apiUrl}/newPhoto`, {
      method: 'POST',
      body: formData,
      headers: {
        // Authorization: `Bearer ${user?.token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de l'ajout de l'image:", error);
    throw error;
  }
};

export const updateImage = async (id: string, image: Photo) => {
  // const user = getAuthenticatedUser();

  try {
    const response = await fetch(`${apiUrl}/updatePhoto`, {
      method: 'PUT',
      body: JSON.stringify({ id, image }),
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${user?.token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'image:", error);
    throw error;
  }
};
