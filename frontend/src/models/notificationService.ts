const API_URL = '/api/notifications';

export const getNotificationsService = async (token: string) => {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Response status:', response.status); 
    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    console.log('Notifications data:', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des notifications:', error);
    throw error;
  }
};

export const markAsReadService = async (id: number, token: string) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error(await response.text());

  } catch (error) {
    console.error('Erreur lors de la récupération des notifications:', error);
    throw error;
  }
};