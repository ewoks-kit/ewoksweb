import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Redirect, useSearchParams } from 'wouter';

import { login } from './api/auth';
import { isSignedIn } from './config';
import styles from './LoginRoute.module.css';
import useAuthStore from './store/useAuthStore';

interface LoginFormValues {
  username: string;
  password: string;
}

function LoginRoute() {
  const token = useAuthStore((st) => st.token);
  const setToken = useAuthStore((st) => st.setToken);
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { username: '', password: '' },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ username, password }: LoginFormValues) =>
      login(username, password),
    onSuccess: setToken,
    onError: (error) => {
      setError('root', { message: error.message });
    },
  });

  if (isSignedIn(token)) {
    const next = searchParams.get('next');
    // Only allow in-app redirects
    return <Redirect to={next?.startsWith('/') ? next : '/'} replace />;
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit((values) => {
        mutate(values);
      })}
    >
      <h1 className={styles.title}>Sign in</h1>
      {errors.root && (
        <p className={styles.error} role="alert">
          {errors.root.message}
        </p>
      )}
      <div className={styles.field}>
        <label htmlFor="username" id="username-label">
          Username
        </label>
        <input
          id="username"
          aria-labelledby="username-label"
          type="text"
          autoComplete="username"
          {...register('username', { required: true })}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="password" id="password-label">
          Password
        </label>
        <input
          id="password"
          aria-labelledby="password-label"
          type="password"
          autoComplete="current-password"
          {...register('password', { required: true })}
        />
      </div>
      <button className={styles.submit} type="submit" disabled={isPending}>
        Sign in
      </button>
    </form>
  );
}

export default LoginRoute;
