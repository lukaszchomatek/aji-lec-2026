import { createHttpClient } from './httpClient';

const client = createHttpClient('http://localhost:3001');

export const authApi = {
  async login(username, password) {
    const { data } = await client.post('/login', {
      username,
      password
    });

    return data;
  },

  async refreshToken(refreshToken) {
    const { data } = await client.post('/token', {
      token: refreshToken
    });

    return data;
  },

  async logout(refreshToken) {
    await client.delete('/logout', {
      data: {
        token: refreshToken
      }
    });
  }
};