import { SaleLine } from '../types/basketTypes';
import {
  BatchProposal,
  batchestatus,
  EditProductType,
} from '../types/batchTypes';

const API_BASE_URL = '/api/batches';
const API_BASE_URL_IMAGE = '/api/photos';
const API_BASE_URL_PRODUCT = '/api/products';

export const createbatcheservice = async (
  data: BatchProposal,
  token: string,
) => {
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
};

export const fetchProductsByNameService = async (
  name: string,
  token: string,
) => {
  const encodedName = encodeURI(name);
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
};

export const getMybatchesService = async (
  token: string,
  filtre: batchestatus,
) => {
  const encodedName = encodeURI(filtre);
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
};

export const getAllImagesService = async (name: string, token: string) => {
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
};

export const uploadNewImageService = async (
  id: number,
  image: File,
  token: string,
) => {
  const formData = new FormData();
  formData.append('photoFile', image);

  const response = await fetch(`${API_BASE_URL}/${id}/photo/upload`, {
    method: 'POST',
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error(await response.text());
};

export const updateImageService = async (
  id: number,
  pictureUrl: string,
  token: string,
) => {
  const response = await fetch(`${API_BASE_URL}/${id}/photo/select`, {
    method: 'PUT',
    body: JSON.stringify({ pictureUrl }),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }
};

export const getAllbatchesService = async () => {
  const response = await fetch(`${API_BASE_URL}/in-sale`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error(await response.text());

  const data = await response.json();
  return data;
};

export const refuseOrAcceptBatchService = async (
  id: number,
  token: string,
  decision: 'refuse' | 'accept',
  version: number | undefined,
  reason?: string,
) => {
  const body: {
    decision: 'accept' | 'refuse';
    version: number;
    reason?: string;
  } = { decision, version: version ?? 0 };
  if (decision === 'refuse' && reason) {
    body.reason = reason;
  }
  const response = await fetch(`${API_BASE_URL}/${id}/proposal`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(await response.text());
};

export const getProposedBatchesService = async (token: string) => {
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
};

export const getAcceptedBatchesService = async (token: string) => {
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
};

export const deliveredBatchesService = async (
  id: number,
  token: string,
  version: number | undefined,
) => {
  const response = await fetch(`${API_BASE_URL}/${id}/delivered`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: version?.toString(),
  });
  if (!response.ok) throw new Error(await response.text());

  const data = await response.text();
  return data;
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
  version: number | undefined,
): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/${batchId}/remove-stock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ quantity, version }),
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erreur lors du retrait de stock');
  }
};

export const postCreateSale = async (token: string, saleLines: SaleLine[]) => {
  const response = await fetch(`/api/sales/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(saleLines),
  });

  if (!response.ok) {
    throw new Error(`${await response.text}`);
  }
};

export const getAllProductTypesService = async () => {
  const response = await fetch(`${API_BASE_URL_PRODUCT}/types`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error(await response.text());

  const data = await response.json();
  return data;
};

export const createProductTypeService = async (
  token: string,
  productType: string,
) => {
  const response = await fetch(`${API_BASE_URL_PRODUCT}/type`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productType }),
  });
  if (!response.ok) throw new Error(await response.text());
};

export const editProductTypeService = async (
  token: string,
  editProductType: EditProductType,
) => {
  const response = await fetch(`${API_BASE_URL_PRODUCT}/type/edit`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(editProductType),
  });
  if (!response.ok) throw new Error(await response.text());
};
