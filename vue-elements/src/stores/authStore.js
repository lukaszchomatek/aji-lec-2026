import { defineStore } from 'pinia';
import { authApi } from '@/api/authApi';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: localStorage.getItem('accessToken'),
    refreshToken: localStorage.getItem('refreshToken')
  }),

  getters: {
    isLoggedIn: state => !!state.refreshToken,

    authorizationHeader: state =>
      state.accessToken
        ? { Authorization: `Bearer ${state.accessToken}` }
        : {}
  },

  actions: {
    async login(username, password) {
      const result = await authApi.login(username, password);

      this.accessToken = result.accessToken;
      this.refreshToken = result.refreshToken;

      localStorage.setItem('accessToken', this.accessToken);
      localStorage.setItem('refreshToken', this.refreshToken);
    },

    async refresh() {
      const result = await authApi.refreshToken(this.refreshToken);

      this.accessToken = result.accessToken;

      localStorage.setItem('accessToken', this.accessToken);
    },

    async logout() {
      try {
        if (this.refreshToken) {
          await authApi.logout(this.refreshToken);
        }
      } finally {
        this.clearTokens();
      }
    },

    clearTokens() {
      this.accessToken = null;
      this.refreshToken = null;

      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }
});