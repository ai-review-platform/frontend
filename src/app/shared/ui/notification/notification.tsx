import {
  CheckCircleIcon,
  XCircleIcon,
  AlertIcon,
  InfoIcon,
  type Icon,
  XIcon,
} from '@primer/octicons-react';
import { type NotificationItem, type NotificationType } from '@shared/lib/notifications';

import { IconButton, Stack, Text } from '@primer/react';
import { useTranslation } from 'react-i18next';
import styles from './notification.module.css';
const notificationConfig: Record<NotificationType, Icon> = {
  success: CheckCircleIcon,
  warning: AlertIcon,
  info: InfoIcon,
  error: XCircleIcon,
};

interface NotificationProps {
  notification: NotificationItem;
  onClose: () => void;
  onExited: () => void;
}

export const Notification = ({ notification, onClose, onExited }: NotificationProps) => {
  const Icon = notificationConfig[notification.type];
  const { t } = useTranslation();

  return (
    <Stack
      onAnimationEnd={() => {
        if (notification.isClosing) {
          onExited();
        }
      }}
      className={styles['notification'] ?? ''}
      data-type={notification.type}
      direction="horizontal"
      align="center"
      gap="normal"
      padding="normal"
      data-closing={notification.isClosing}
    >
      <Icon className={styles['icon'] ?? ''} size={16} />
      <Text className={styles['text'] ?? ''}>{notification.text}</Text>
      <IconButton
        onClick={onClose}
        aria-label={t('notification.close')}
        type="button"
        icon={XIcon}
        variant="invisible"
        size="small"
      />
    </Stack>
  );
};
