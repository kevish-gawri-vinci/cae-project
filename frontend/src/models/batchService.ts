import { BatchProposal, BatcheStatus } from '../types/batcheTypes';

const API_BASE_URL = 'http://localhost:3000/batches';

export const createBatchService = async (
  data: BatchProposal,
  token: string,
) => {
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

export const fetchProductsByNameService = async (
  name: string,
  token: string,
) => {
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

export const getMyBatchesService = async (
  token: string,
  filtre: BatcheStatus,
) => {
  const apiUrl = new URL('http://localhost:3000/batches');
  apiUrl.searchParams.append('/status', filtre);
  try {
    const response = await fetch(`${apiUrl}`, {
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

export const getAllImagesService = async (name: string, token: string) => {
  const apiUrl = 'http://localhost:3000/photos';
  console.log('name:', encodeURIComponent(name));
  try {
    const response = await fetch(
      `${apiUrl}/get?param=${encodeURIComponent(name)}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des images:', error);
    throw error;
  }
};

export const uploadNewImageService = async (
  id: number,
  image: File,
  token: string,
) => {
  const apiUrl = 'http://localhost:3000/photos';

  const formData = new FormData();
  formData.append('file', image);
  formData.append('id', id.toString());

  try {
    const response = await fetch(`${apiUrl}/upload`, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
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

export const updateImageService = async (
  id: number,
  pictureUrl: string,
  token: string,
) => {
  const apiUrl = 'http://localhost:3000/photos';

  try {
    const response = await fetch(`${apiUrl}/update`, {
      method: 'PUT',
      body: JSON.stringify({ id, pictureUrl }),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(JSON.stringify({ id, pictureUrl }));

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'image:", error);
    throw error;
  }
};
