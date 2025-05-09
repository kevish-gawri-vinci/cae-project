import React, { createContext, useContext, useState } from 'react';
import { NotificationContextType, Notification } from '../types/notificationTypes';
import { UserContextType } from '../types/types';
import { UserContext } from './UserContext';
import { getNotificationsService, markAsReadService } from '../models/notificationService';


const defaultNotificationContext: NotificationContextType = {
    selected: null,
    setSelected: () => {},
    getNotifications: async () => [],
    markAsRead: () => {},
};

const NotificationContext = createContext<NotificationContextType>(defaultNotificationContext);

const NotificationContextProvider = ({ children }: { children: React.ReactNode }) => {
    const { authenticatedUser } = useContext<UserContextType>(UserContext);
    const [selected, setSelected] = useState<Notification | null>(null);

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
        selected,
        setSelected,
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
