import { Button, FormControl, Heading, TextInput, Link } from '@primer/react';
import { Stack } from '@primer/react/experimental';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '@shared/ui/auth-layout';
import { useState } from 'react';
import { EyeIcon, EyeClosedIcon, MarkGithubIcon } from '@primer/octicons-react';

import { Link as RouterLink } from 'react-router';
import styles from './login-page.module.css';
import { useForm } from '@tanstack/react-form';
import { useNotifier } from '@shared/lib/notifications';
import { useLogin } from '../model/use-login';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
interface PasswordInputProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}

const PasswordInput = ({ name, value, onChange, onBlur }: PasswordInputProps) => {
  const { t } = useTranslation();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <TextInput
      name={name}
      type={isPasswordVisible ? 'text' : 'password'}
      value={value}
      onChange={(event) => {
        onChange(event.target.value);
      }}
      onBlur={onBlur}
      autoComplete="current-password"
      size="large"
      block
      trailingAction={
        <TextInput.Action
          type="button"
          icon={isPasswordVisible ? EyeClosedIcon : EyeIcon}
          aria-label={isPasswordVisible ? t('login.hidePassword') : t('login.showPassword')}
          onClick={() => {
            setIsPasswordVisible((prev) => !prev);
          }}
        />
      }
    />
  );
};
export const LoginPage = () => {
  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    onSubmit: ({ value }) => {
      login(value);
    },
  });
  const { t } = useTranslation();
  const notifier = useNotifier();
  const { login, isPending } = useLogin();
  return (
    <AuthLayout>
      <Stack direction="vertical" gap="normal">
        <Heading as="h1">{t('login.title')}</Heading>

        <Stack
          as="form"
          direction="vertical"
          gap="normal"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit();
          }}
        >
          <form.Field
            name="email"
            validators={{
              onBlur: ({ value }) => {
                const email = value.trim();

                if (!email) {
                  return t('login.errors.emailRequired');
                }

                if (email.length > 254) {
                  return t('login.errors.emailTooLong');
                }

                if (!EMAIL_REGEX.test(email)) {
                  return t('login.errors.emailInvalid');
                }

                return undefined;
              },
            }}
          >
            {(field) => (
              <FormControl>
                <FormControl.Label>{t('login.email')}</FormControl.Label>
                <TextInput
                  name={field.name}
                  value={field.state.value}
                  onChange={(event) => {
                    field.handleChange(event.target.value);
                  }}
                  onBlur={field.handleBlur}
                  type="email"
                  autoComplete="email"
                  size="large"
                  block
                />
                {field.state.meta.errors.length > 0 && (
                  <FormControl.Validation variant="error">
                    {field.state.meta.errors[0]}
                  </FormControl.Validation>
                )}
              </FormControl>
            )}
          </form.Field>

          <form.Field
            name="password"
            validators={{
              onBlur: ({ value }) => {
                if (!value) {
                  return t('login.errors.passwordRequired');
                }

                return undefined;
              },
            }}
          >
            {(field) => (
              <FormControl>
                <FormControl.Label>{t('login.password')}</FormControl.Label>

                <PasswordInput
                  name={field.name}
                  value={field.state.value}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors.length > 0 && (
                  <FormControl.Validation variant="error">
                    {field.state.meta.errors[0]}
                  </FormControl.Validation>
                )}
              </FormControl>
            )}
          </form.Field>

          <Button disabled={isPending} type="submit" variant="primary" size="large" block>
            {t('login.submit')}
          </Button>
          <div className={styles['separator']}>
            <span>{t('login.or')}</span>
          </div>

          <Button
            onClick={() => {
              notifier.add({
                type: 'success',
                text: 'Сервер недоступен',
                timer: 5000,
              });
            }}
            type="button"
            variant="default"
            leadingVisual={MarkGithubIcon}
            size="large"
            block
          >
            {t('login.github')}
          </Button>
          <p className={styles['registration']}>
            {t('login.noAccount')}{' '}
            <Link as={RouterLink} to="/register" inline>
              {t('login.register')}
            </Link>
          </p>
        </Stack>
      </Stack>
    </AuthLayout>
  );
};
