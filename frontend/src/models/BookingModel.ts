import { Reservation } from '../types/basketTypes';
import { getAuthenticatedUser } from '../utils/session';

const apiBookingUrl =
  'https://httpdump.app/dumps/0ddd4dfe-ac4f-4a66-96a0-45e2e2fba0c8';

export const booking = async (reservation: Reservation) => {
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
