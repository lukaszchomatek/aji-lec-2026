import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';

export function createHttpClient(baseURL, authenticated = false) {
  const client = axios.create({ baseURL });

  if (authenticated) {
    client.interceptors.request.use(config => {
      const authStore = useAuthStore();

      if (authStore.accessToken) {
        config.headers.Authorization =
          `Bearer ${authStore.accessToken}`;
      }

      return config;
    });

    client.interceptors.response.use(
      response => response,

      async error => {
        const authStore = useAuthStore();

        if (
          error.response?.status === 401 &&
          authStore.refreshToken
        ) {
          await authStore.refresh();
        }

        return await Promise.reject(error);
      }
    );
  }

  return client;
}