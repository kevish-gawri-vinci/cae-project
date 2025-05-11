const API_BASE_URL = '/api';

export const getReservationsService = async (token: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    console.log('data in service:', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations:', error);
    throw error;
  }
};

export const getReservationInfoService = async (
  token: string,
  reservationId: number,
) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reservations/${reservationId}`,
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
    console.log('data info in service:', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations:', error);
    throw error;
  }
};

export const cancelReservationService = async (
  token: string,
  reservationId: number,
) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reservations/${reservationId}/cancel`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (!response.ok) throw new Error(await response.text());
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations:', error);
    throw error;
  }
};

export const retrieveReservationService = async (
  token: string,
  reservationId: number,
) => {
  const response = await fetch(
    `${API_BASE_URL}/reservations/${reservationId}/retrieve`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) throw new Error(await response.text());
};

export const abandonReservationService = async (
  token: string,
  reservationId: number,
) => {
  const response = await fetch(
    `${API_BASE_URL}/reservations/${reservationId}/abandon`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) throw new Error(await response.text());
};
