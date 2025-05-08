import React, { createContext, useContext } from 'react';
import { NotificationContextType } from '../types/notificationTypes';
import { UserContextType } from '../types/types';
import { UserContext } from './UserContext';
import { getNotificationsService, markAsReadService } from '../models/notificationService';


const defaultNotificationContext: NotificationContextType = {
    getNotifications: async () => [],
    markAsRead: () => {},
};

const NotificationContext = createContext<NotificationContextType>(defaultNotificationContext);

const NotificationContextProvider = ({ children }: { children: React.ReactNode }) => {
    const { authenticatedUser } = useContext<UserContextType>(UserContext);

    const getNotifications = async () => {
        if (!authenticatedUser) {
            throw new Error('Utilisateur non authentifié');
        }
        const notifications = await getNotificationsService(authenticatedUser.token);
        return notifications;
    };

    const markAsRead = (id: number) => {
        if (!authenticatedUser) {
            throw new Error('Utilisateur non authentifié');
        }
        try {
            markAsReadService(id, authenticatedUser.token);
        } catch (error) {
            throw new Error('Erreur lors de la mise à jour de la notification. Veuillez réessayer.');
        }
    };

    const myContext: NotificationContextType = {
        getNotifications,
        markAsRead,
    };

    return (
        <NotificationContext.Provider value={myContext}>
            {children}
        </NotificationContext.Provider>
    );
};

export { NotificationContext, NotificationContextProvider };
