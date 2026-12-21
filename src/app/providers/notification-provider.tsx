import { useCallback, useState, useMemo, type PropsWithChildren, useRef, useEffect } from 'react';
import {
  NotificationContext,
  type NotificationItem,
  type NotificationOptions,
} from '@shared/lib/notifications';
import { NotificationList } from '@shared/ui/notification';

export const NotificationProvider = ({ children }: PropsWithChildren) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const notificationTimersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const removeAfterExit = useCallback((notificationId: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== notificationId));
  }, []);
  const remove = useCallback((notificationId: string) => {
    setNotifications((prev) => {
      return prev.map((notification) => {
        if (notification.id === notificationId) {
          return {
            ...notification,
            isClosing: true,
          };
        }
        return notification;
      });
    });
    const timerId = notificationTimersRef.current.get(notificationId);
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    notificationTimersRef.current.delete(notificationId);
  }, []);
  const add = useCallback(
    (options: NotificationOptions) => {
      const id = crypto.randomUUID();
      const { type, text, timer } = options;

      const value: NotificationItem = {
        id,
        type,
        text,
        isClosing: false,
      };
      setNotifications((prevNotifications) => [...prevNotifications, value]);
      const delay = timer ?? 5000;

      if (delay > 0) {
        const timerId = setTimeout(() => {
          remove(id);
        }, delay);
        notificationTimersRef.current.set(id, timerId);
      }
    },
    [remove],
  );

  const value = useMemo(() => {
    return {
      add,
      remove,
    };
  }, [add, remove]);
  useEffect(() => {
    return () => {
      notificationTimersRef.current.forEach((value) => {
        clearTimeout(value);
      });
      notificationTimersRef.current.clear();
    };
  }, []);
  return (
    <NotificationContext value={value}>
      {children}
      <NotificationList
        notifications={notifications}
        onRemove={remove}
        onExited={removeAfterExit}
      />
    </NotificationContext>
  );
};
