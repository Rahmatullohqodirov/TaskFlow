import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE = 'http://localhost:8000/api';

export interface User {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  level?: number;
  total_xp?: number;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

class AuthService {
  private client = axios.create({
    baseURL: API_BASE,
  });

  constructor() {
    this.client.interceptors.request.use((config) => {
      const token = Cookies.get('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          const refreshToken = Cookies.get('refresh_token');
          if (refreshToken) {
            try {
              const { data } = await this.client.post('/auth/refresh/', {
                refresh: refreshToken,
              });
              Cookies.set('access_token', data.access, { expires: 1 });
              originalRequest.headers.Authorization = `Bearer ${data.access}`;
              return this.client(originalRequest);
            } catch {
              this.logout();
            }
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async register(username: string, email: string, password: string) {
    const { data } = await this.client.post('/auth/register/', {
      username,
      email,
      password,
    });
    return data;
  }

  async login(email: string, password: string) {
    const { data } = await this.client.post<AuthTokens>('/auth/login/', {
      email,
      password,
    });
    Cookies.set('access_token', data.access, { expires: 1 });
    Cookies.set('refresh_token', data.refresh, { expires: 30 });
    return data;
  }

  async getProfile(): Promise<User> {
    const { data } = await this.client.get('/users/me/');
    return data;
  }

  logout() {
    Cookies.remove('access_token');
    Cookies.remove('refresh_token');
  }

  isAuthenticated(): boolean {
    return !!Cookies.get('access_token');
  }

  getClient() {
    return this.client;
  }
}

export const authService = new AuthService();
