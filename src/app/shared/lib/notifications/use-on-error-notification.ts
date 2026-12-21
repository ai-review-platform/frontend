import { useTranslation } from 'react-i18next';
import { HttpError } from '@shared/api/http-client';
import { useNotifier } from './use-notifier';

export const useOnErrorNotification = () => {
  const notifier = useNotifier();
  const { t } = useTranslation();

  return (error: unknown) => {
    let message = t('errors.unknown');

    if (error instanceof HttpError) {
      switch (error.status) {
        case 403:
          message = t('errors.forbidden');
          break;

        case 404:
          message = t('errors.notFound');
          break;

        case 409:
          message = t('errors.conflict');
          break;

        case 500:
          message = t('errors.internalServerError');
          break;

        case 503:
          message = t('errors.serviceUnavailable');
          break;
      }
    }

    notifier.add({
      type: 'error',
      text: message,
    });
  };
};
