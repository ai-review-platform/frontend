import { useContext } from 'react';
import { NotificationContext } from './notification-context';
export const useNotifier = () => {
  const context = useContext(NotificationContext);
  if (context === null) {
    throw new Error('useNotifier must be used within NotificationProvider');
  }
  return context;
};
