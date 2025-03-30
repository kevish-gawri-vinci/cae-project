import { Reservation } from '../types/basketTypes';
import { getAuthenticatedUser } from '../utils/session';

const apiBookingUrl =
  'http://localhost:3000/reservations/finalize'; 

export const postFinalize = async (reservation: Reservation) => {
  const payload = { reservation };
  const user = getAuthenticatedUser();
  console.log('booking::payload:', payload);
  try {
    const response = await fetch(`${apiBookingUrl}`, {
      method: 'POST',
      body: JSON.stringify({ reservation }),

      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user?.token}`,
      },
    });

    if (!response.ok) throw new Error(await response.text());
  } catch (error) {
    console.error('Erreur lors de la réservation:', error);
    throw error;
  }
};
