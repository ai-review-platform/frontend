import { Stack } from '@primer/react';
import { type NotificationItem } from '@shared/lib/notifications';
import { Notification } from './notification';
interface NotificationListProps {
  notifications: NotificationItem[];
  onRemove: (id: string) => void;
  onExited: (id: string) => void;
}
import styles from './notification.module.css';
export const NotificationList = ({ notifications, onRemove, onExited }: NotificationListProps) => {
  return (
    <Stack direction="vertical" gap="normal" className={styles['notification-list'] ?? ''}>
      {notifications.map((notification) => {
        return (
          <Notification
            key={notification.id}
            notification={notification}
            onClose={() => {
              onRemove(notification.id);
            }}
            onExited={() => {
              onExited(notification.id);
            }}
          />
        );
      })}
    </Stack>
  );
};
