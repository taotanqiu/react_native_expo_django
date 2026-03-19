// frontend/contexts/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/auth';
import { useRouter } from 'expo-router';  // 添加这行

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
      const router = useRouter();  // 添加这行

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const authenticated = await authService.isAuthenticated();
      setIsAuthenticated(authenticated);
      
      if (authenticated) {
        const userData = await authService.getCurrentUser();
        setUser(userData);
      }
    } catch (error) {
      console.log('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ 确保 register 函数存在
  const register = async (userData) => {
    try {
      console.log('Register called with:', userData); // 调试用
      const result = await authService.register(userData);
      console.log('Register result:', result); // 调试用
      
      if (result.success) {
        setUser(result.data.user);
        setIsAuthenticated(true);
      }

      router.replace('/(tabs)/home');
        
        return { success: true, data: result.data };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: error.message };
    }
  };

  const login = async (username, password) => {
    try {
      const result = await authService.login(username, password);
      if (result.success) {
        setUser(result.data.user);
        setIsAuthenticated(true);
      }
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  // ✅ 确保 value 对象包含 register
  const value = {
    user,
    isLoading,
    isAuthenticated,
    register,  // ← 必须在这里！
    login,
    logout,
  };

  console.log('AuthProvider value:', value); // 调试用

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};