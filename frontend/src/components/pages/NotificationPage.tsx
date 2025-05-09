import {
  Avatar,
  Badge,
  Box,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from '@mui/material';
import { useState, useContext, useEffect } from 'react';
import { NotificationContext } from '../../contexts/NotificationContext';
import { UserContext } from '../../contexts/UserContext';
import {
  NotificationContextType,
  Notification,
} from '../../types/notificationTypes';
import { UserContextType } from '../../types/types';
import OneNotification from '../Notification/OneNotification';
import { formatDate } from 'date-fns';
import React from 'react';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';

const NotificationPage = () => {
  const { getNotifications, markAsRead, selected } =
    useContext<NotificationContextType>(NotificationContext);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(selected);
  const [loading, setLoading] = useState(true);
  const { isReady } = useContext<UserContextType>(UserContext);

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
      } catch (error) {
        console.error(
          'Erreur lors de la récupération des notifications:',
          error,
        );
      }
    };
    fetchNotifications();
  }, [getNotifications]);

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.isRead) {
      setNotifications((prevNotifications) =>
        prevNotifications.map((n) =>
          n.id === notification.id ? { ...n, isRead: true } : n,
        ),
      );
      markAsRead(notification.id);
    }
    setSelectedNotification(notification);
    setSelectedNotification(notification);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        height: '65vh',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        overflow: 'hidden',
      }}
    >
      {/* Colonne de gauche - Liste */}
      <Box
        sx={{
          width: '20%',
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ overflowY: 'auto', padding: 2 }}>
          <List dense={false}>
            {notifications.map((notification) => (
              <React.Fragment key={notification.id}>
                <ListItem
                  alignItems="flex-start"
                  sx={{
                    bgcolor: notification.isRead ? 'inherit' : 'action.hover',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.selected' },
                  }}
                  onClick={() => {
                    handleNotificationClick(notification);
                  }}
                >
                  <ListItemAvatar>
                    <Badge
                      color="primary"
                      variant="dot"
                      invisible={notification.isRead}
                      anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                    >
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <CircleNotificationsIcon />
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: notification.isRead ? 'normal' : 'bold',
                        }}
                      >
                        {notification.message}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.primary"
                          sx={{ display: 'block' }}
                        >
                          {formatDate(
                            new Date(notification.dateTime),
                            'dd/MM/yyyy',
                          )}
                        </Typography>
                        {notification.reason && (
                          <Typography
                            component="span"
                            variant="caption"
                            color={
                              notification.reason
                                .toLowerCase()
                                .includes('urgence')
                                ? 'error.main'
                                : 'text.secondary'
                            }
                            sx={{ fontStyle: 'italic' }}
                          >
                            {notification.reason}
                          </Typography>
                        )}
                      </>
                    }
                  />
                </ListItem>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            ))}
          </List>
        </Box>
      </Box>

      {/* Colonne de droite - Détail */}
      <Box sx={{ width: '80%' }}>
        {selectedNotification ? (
          <OneNotification notification={selectedNotification} />
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: 'text.secondary',
              p: 3,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6">
              Aucune notification sélectionnée
            </Typography>
            <Typography variant="body1">
              Sélectionnez une notification dans la liste pour afficher les
              détails
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
export default NotificationPage;
