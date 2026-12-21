import { createContext } from 'react';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationOptions {
  type: NotificationType;
  text: string;
  timer?: number;
}

export interface NotificationItem extends NotificationOptions {
  id: string;
  isClosing: boolean;
}

interface NotificationContextValue {
  add: (options: NotificationOptions) => void;
  remove: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextValue | null>(null);
