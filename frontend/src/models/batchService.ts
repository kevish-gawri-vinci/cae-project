import { BatchProposal, batchestatus } from '../types/batchTypes';

const API_BASE_URL = '/api/batches';
const API_BASE_URL_IMAGE = '/api/photos';
const API_BASE_URL_PRODUCT = '/api/products';

export const createbatcheservice = async (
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
    const response = await fetch(`${API_BASE_URL}/`, {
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
  const encodedName = encodeURI(name);
  try {
    const response = await fetch(
      `${API_BASE_URL_PRODUCT}/search?name=${encodedName}`,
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
    console.error('Erreur lors de la récupération des produits:', error);
    throw error;
  }
};

export const getMybatchesService = async (
  token: string,
  filtre: batchestatus,
) => {
  const encodedName = encodeURI(filtre);
  try {
    const response = await fetch(`${API_BASE_URL}?type=${encodedName}`, {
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
  console.log('name:', encodeURIComponent(name));
  try {
    const response = await fetch(
      `${API_BASE_URL_IMAGE}?param=${encodeURIComponent(name)}`,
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
  const formData = new FormData();
  formData.append('photoFile', image);

  try {
    const response = await fetch(`${API_BASE_URL}/${id}/photo/upload`, {
      method: 'POST',
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());

    // const data = await response.json();
    // return data;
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
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/photo/select`, {
      method: 'PUT',
      body: JSON.stringify({ pictureUrl }),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(JSON.stringify({ pictureUrl }));

    if (!response.ok) throw new Error(await response.text());

    // const data = await response.json();
    // return data;
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'image:", error);
    throw error;
  }
};

export const getAllbatchesService = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/in-sale`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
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

export const refuseOrAcceptBatchService = async (
  id: number,
  token: string,
  decision: 'refuse' | 'accept',
  reason?: string,
) => {
  const body: { decision: 'accept' | 'refuse'; reason?: string } = { decision };
  if (decision === 'refuse' && reason) {
    body.reason = reason;
  }
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/proposal`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(await response.text());
  } catch (error) {
    console.error('Erreur lors de la mise à jour du lot:', error);
    throw error;
  }
};

export const getProposedBatchesService = async (token: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/proposed`, {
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

export const getAcceptedBatchesService = async (token: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/accepted`, {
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

export const deliveredBatchesService = async (id: number, token: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/delivered`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error(await response.text());

    const data = await response.text();
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des lots:', error);
    throw error;
  }
};

export const fetchAllTimeSalesForOneProduct = async (
  token: string,
  productId: number,
) => {
  const response = await fetch(`${API_BASE_URL_PRODUCT}/${productId}/sales`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`${await response.text}`);
  }
  const data = await response.json();
  return data;
};

export const fetchYearSalesForOneProduct = async (
  token: string,
  productId: number,
  year: number,
) => {
  const param = `year=${encodeURIComponent(year)}`;
  const response = await fetch(
    `${API_BASE_URL_PRODUCT}/${productId}/sales?${param}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`${await response.text}`);
  }
  const data = await response.json();
  return data;
};

export const removeStockService = async (
  batchId: number,
  quantity: number,
  token: string,
): Promise<void> => {
  console.log('➡️ Envoi retrait de stock', {
    url: `/batches/${batchId}/remove-stock`,
    quantity,
    token,
  });
  const response = await fetch(`${API_BASE_URL}/${batchId}/remove-stock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ quantity }),
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erreur lors du retrait de stock');
  }
};
