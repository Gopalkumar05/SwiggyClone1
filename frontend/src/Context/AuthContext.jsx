import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        console.log('🚀 Initializing authentication...');
        
        const token = authService.getToken();
        const savedUser = authService.getUser();
        
        console.log('📝 Stored Token:', !!token);
        console.log('👤 Stored User:', !!savedUser);
        
        if (token && savedUser) {
          // Token aur user dono hai - verify karo server se
          try {
            console.log('🔐 Validating token with server...');
            const response = await authService.getProfile();
            if (response.data?.data?.user) {
              console.log('✅ Token is valid, setting user:', response.data.data.user.email);
              setUser(response.data.data.user);
              // Update localStorage with fresh user data
              localStorage.setItem('user', JSON.stringify(response.data.data.user));
            } else {
              throw new Error('Invalid user data from server');
            }
          } catch (error) {
            console.error('❌ Token validation failed:', error);
            // Token invalid hai - clear karo
            console.log('🗑️ Clearing invalid authentication data...');
            authService.logout();
            setUser(null);
          }
        } else {
          // Token ya user missing hai - clear karo
          console.log('❌ No valid authentication data found');
          authService.logout();
          setUser(null);
        }
      } catch (error) {
        console.error('💥 Auth initialization error:', error);
        authService.logout();
        setUser(null);
      } finally {
        console.log('✅ Auth initialization complete');
        setLoading(false);
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      console.log('🔐 Attempting login for:', email);
      
      const response = await authService.login(email, password);
      
      console.log('📨 Login API Response:', response);
      console.log('📊 Response data structure:', {
        token: !!response.data?.token,
        user: !!response.data?.data?.user,
        dataUser: response.data?.data?.user
      });
      
      if (response.data?.token && response.data?.data?.user) {
        console.log('✅ Login successful, setting user state');
        setUser(response.data.data.user);
        console.log('👤 User state set to:', response.data.data.user.email);
        console.log('🔐 Token stored:', !!response.data.token);
      } else {
        console.error('❌ Invalid response structure:', response.data);
        throw new Error('Invalid response from server - missing user data');
      }
      
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      setError(errorMessage);
      console.error('❌ Login error:', errorMessage);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      console.log('📝 Attempting registration for:', userData.email);
      
      const response = await authService.register(userData);
      
      console.log('📨 Registration API Response:', response);
      
      if (response.data?.token && response.data?.data?.user) {
        console.log('✅ Registration successful, setting user state');
        setUser(response.data.data.user);
      } else {
        console.error('❌ Invalid response structure:', response.data);
        throw new Error('Invalid response from server - missing user data');
      }
      
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
      setError(errorMessage);
      console.error('❌ Registration error:', errorMessage);
      throw error;
    }
  };

  const logout = () => {
    try {
      console.log('🚪 Logging out...');
      authService.logout();
      setUser(null);
      setError(null);
      console.log('✅ Logout successful');
    } catch (error) {
      console.error('❌ Error during logout:', error);
      setError('Logout failed');
    }
  };

  const updateProfile = async (profileData) => {
    try {
      setError(null);
      console.log('📋 Updating profile...');
      
      const response = await authService.updateProfile(profileData);
      if (response.data?.data?.user) {
        setUser(response.data.data.user);
        console.log('✅ Profile updated successfully');
      }
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Profile update failed';
      setError(errorMessage);
      console.error('❌ Profile update error:', errorMessage);
      throw error;
    }
  };

  const clearError = () => setError(null);

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    clearError,
    error,
    isAuthenticated: !!user && !!authService.getToken(),
    loading,
    isInitialized
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;