const API_URL = '/api/notifications';

export const getNotificationsService = async (token: string) => {
  const response = await fetch(API_URL, {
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

export const markAsReadService = async (id: number, token: string) => {
  const response = await fetch(`${API_URL}/${id}/is-read`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(await response.text());
};
