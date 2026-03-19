// frontend/services/auth.js
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = 'http://localhost:8000/api';

// Token 存储键名
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_DATA_KEY = 'user_data';

class AuthService {
  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 请求拦截器 - 自动添加 token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await this.getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器 - 处理 token 过期
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        // 如果是 401 错误且没有重试过
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            // 尝试刷新 token
            const newToken = await this.refreshToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return this.api(originalRequest);
            }
          } catch (refreshError) {
            // 刷新失败，清除本地数据
            await this.logout();
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  // 注册
   async register(userData) {
    try {
      const response = await this.api.post('/auth/register/', {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        password2: userData.password2,
        phone: userData.phone || '',
      });

      if (response.data) {
        await this._storeAuthData(response.data);
        return { success: true, data: response.data };
      }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || { message: 'Registration failed' },
      };
    }
  }

  // 登录
  async login(username, password) {
    try {
      const response = await this.api.post('/auth/login/', {
        username,
        password,
      });

      if (response.data) {
        await this._storeAuthData(response.data);
        return { success: true, data: response.data };
      }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || { message: 'Login failed' },
      };
    }
  }

  // 用邮箱登录
  async loginWithEmail(email, password) {
    try {
      const response = await this.api.post('/auth/login/', {
        email,
        password,
      });

      if (response.data) {
        await this._storeAuthData(response.data);
        return { success: true, data: response.data };
      }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || { message: 'Login failed' },
      };
    }
  }

  // 退出登录
  async logout() {
    try {
      const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
      if (refreshToken) {
        await this.api.post('/auth/logout/', { refresh_token: refreshToken });
      }
    } catch (error) {
      console.log('Logout error:', error);
    } finally {
      await this._clearAuthData();
    }
  }

  // 刷新 token
  async refreshToken() {
    try {
      const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
      if (!refreshToken) {
        throw new Error('No refresh token');
      }

      const response = await axios.post(`${API_URL}/auth/token/refresh/`, {
        refresh: refreshToken,
      });

      if (response.data.access) {
        await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, response.data.access);
        
        if (response.data.refresh) {
          await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, response.data.refresh);
        }
        
        return response.data.access;
      }
    } catch (error) {
      console.log('Refresh token error:', error);
      await this._clearAuthData();
      return null;
    }
  }

  // 获取当前用户信息
  async getCurrentUser() {
    try {
      const userStr = await SecureStore.getItemAsync(USER_DATA_KEY);
      if (userStr) {
        return JSON.parse(userStr);
      }
      
      // 如果没有本地数据，从 API 获取
      const response = await this.api.get('/auth/me/');
      if (response.data) {
        await SecureStore.setItemAsync(USER_DATA_KEY, JSON.stringify(response.data));
        return response.data;
      }
    } catch (error) {
      console.log('Get user error:', error);
      return null;
    }
  }

  // 检查是否已登录
  async isAuthenticated() {
    const token = await this.getAccessToken();
    return !!token;
  }

  // 获取 access token
  async getAccessToken() {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  }

  // 存储认证数据
  async _storeAuthData(data) {
    if (data.access_token) {
      await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, data.access_token);
    }
    if (data.refresh_token) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, data.refresh_token);
    }
    if (data.user) {
      await SecureStore.setItemAsync(USER_DATA_KEY, JSON.stringify(data.user));
    }
  }

  // 清除认证数据
  async _clearAuthData() {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_DATA_KEY);
  }
}

export default new AuthService();