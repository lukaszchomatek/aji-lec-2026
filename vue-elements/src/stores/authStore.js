import { defineStore } from 'pinia';

const AUTH_URL = 'http://localhost:3001';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: localStorage.getItem('accessToken'),
    refreshToken: localStorage.getItem('refreshToken')
  }),

  getters: {
    isLoggedIn: state => !!state.refreshToken,

    authorizationHeader: state => state.accessToken
      ? { Authorization: `Bearer ${state.accessToken}` }
      : {}
  },

  actions: {
    async login(username, password) {
      const response = await fetch(`${AUTH_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        throw new Error(`Błąd logowania: ${response.status}`);
      }

      const data = await response.json();

      this.accessToken = data.accessToken;
      this.refreshToken = data.refreshToken;

      localStorage.setItem('accessToken', this.accessToken);
      localStorage.setItem('refreshToken', this.refreshToken);
    },

    async refresh() {
      const response = await fetch(`${AUTH_URL}/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token: this.refreshToken
        })
      });

      if (!response.ok) {
        if (response.status === 403) {
          this.clearTokens();
        }

        throw new Error(`Błąd odświeżania: ${response.status}`);
      }

      const data = await response.json();

      this.accessToken = data.accessToken;

      localStorage.setItem('accessToken', this.accessToken);
    },

    async logout() {
      try {
        const response = await fetch(`${AUTH_URL}/logout`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            token: this.refreshToken
          })
        });

        if (!response.ok) {
          throw new Error(`Błąd wylogowania: ${response.status}`);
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