import {Batch} from './batchTypes';

interface Notification {
    id: number;
    inSaleBatchDto: Batch;
    message: string;
    reason: string;
    dateTime: string;
    isRead: boolean;
    }

interface NotificationContextType {
    selected: Notification | null;
    setSelected: (notif: Notification) => void
    getNotifications: () => Promise<Notification[] | []>;
    markAsRead: (id: number) => void;
}

export type { Notification, NotificationContextType };
