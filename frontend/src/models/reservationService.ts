const API_BASE_URL = '/api';

export const getReservationsService = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/reservations`, {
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

export const getReservationInfoService = async (
  token: string,
  reservationId: number,
) => {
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
  return data;
};

export const cancelReservationService = async (
  token: string,
  reservationId: number,
) => {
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
};

export const retrieveReservationService = async (
  token: string,
  reservationId: number,
  version: number | undefined,
) => {
  const response = await fetch(
    `${API_BASE_URL}/reservations/${reservationId}/retrieve`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: version?.toString(),
    },
  );
  if (!response.ok) throw new Error(await response.text());
};

export const abandonReservationService = async (
  token: string,
  reservationId: number,
  version: number | undefined,
) => {
  const response = await fetch(
    `${API_BASE_URL}/reservations/${reservationId}/abandon`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: version?.toString(),
    },
  );
  if (!response.ok) throw new Error(await response.text());
};
