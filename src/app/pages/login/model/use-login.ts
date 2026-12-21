import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { useOnErrorNotification } from '@shared/lib/notifications';
import { login } from '../api/login';

export const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const onError = useOnErrorNotification();

  const { mutate, isPending } = useMutation({
    mutationFn: login,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['auth', 'session'],
      });
      await navigate('/', { replace: true });
    },

    onError,
  });

  return {
    login: mutate,
    isPending,
  };
};
