import { useContext, useEffect, useState } from 'react';
import { UserContextType } from '../../types/types';
import { UserContext } from '../../contexts/UserContext';
import { NotificationContext } from '../../contexts/NotificationContext';
import {
  NotificationContextType,
  Notification,
} from '../../types/notificationTypes';
import { useNavigate } from 'react-router-dom';
import {
  IconButton,
  Badge,
  Popover,
  Box,
  Typography,
  CircularProgress,
  Container,
} from '@mui/material';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';

const NotificationPop = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { isReady } = useContext<UserContextType>(UserContext);
  const { getNotifications, markAsRead, setSelected } =
    useContext<NotificationContextType>(NotificationContext);
  const navigate = useNavigate();
  const [notificationLenght, setNotificationLength] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        console.log('Fetching notifications...');
        const notificationsData = await getNotifications();
        setNotifications(notificationsData);
        setNotificationLength(
          notificationsData.filter((n) => !n.isRead).length,
        );
      } catch (error) {
        console.error(
          'Erreur lors de la récupération des notifications:',
          error,
        );
        setError(
          'Une erreur est survenue lors de la récupération des notifications.',
        );
      }
    };
    fetchNotifications();
  }, [getNotifications]);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpenNotification = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setNotificationLength(0);
  };
  const handleCloseNotification = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)),
    );
    setSelected(notification);
    setNotificationLength(notifications.length - 1);
    navigate('/notification');
    handleCloseNotification();
  };

  return (
    <>
      <IconButton
        color="inherit"
        onClick={handleOpenNotification}
        sx={{ marginLeft: 'auto' }}
        data-testid="notification-icon"
      >
        <Badge badgeContent={notificationLenght} color="error">
          <CircleNotificationsIcon fontSize="large" sx={{ color: 'green' }} />
        </Badge>
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleCloseNotification}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <Box sx={{ padding: 2, width: 300 }}>
          <Typography variant="h6">Notifications</Typography>
          {error ? (
            <Typography variant="body2" color="error">
              {error}
            </Typography>
          ) : loading ? (
            <Container
              maxWidth="sm"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '300px',
              }}
            >
              <CircularProgress />
            </Container>
          ) : notifications.length === 0 ? (
            <Typography variant="body2">Aucune notification</Typography>
          ) : (
            notifications.map((notification) => (
              <Box
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 1.5,
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  backgroundColor: notification.isRead ? 'inherit' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#f0f0f0',
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 0.5,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: notification.isRead ? 'normal' : 'bold',
                      color: notification.isRead
                        ? 'text.secondary'
                        : 'text.primary',
                    }}
                  >
                    {notification.reason}
                  </Typography>
                  {!notification.isRead && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        alignSelf: 'center',
                      }}
                    />
                  )}
                </Box>
                <Box sx={{ display: 'flex' }}>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(notification.dateTime).toLocaleDateString(
                      'fr-FR',
                      {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      },
                    )}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Popover>
    </>
  );
};
export default NotificationPop;
