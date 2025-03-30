import { BatchProposal } from '../types/types';

const API_BASE_URL = 'http://localhost:3000/batches';

const createBatch = async (data: BatchProposal, token: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/new`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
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

export default createBatch;
