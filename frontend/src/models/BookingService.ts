import { Reservation } from '../types/basketTypes';

const apiBookingUrl = '/api/reservations';

export const postFinalizeService = async (
  reservation: Reservation,
  token: string,
) => {
  const payload = { reservation };
  console.log('booking::payload:', payload);
  try {
    const response = await fetch(`${apiBookingUrl}/finalize`, {
      method: 'POST',
      body: JSON.stringify(reservation),

      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());
    return response;
  } catch (error) {
    console.error('Erreur lors de la réservation:', error);
    throw error;
  }
};
