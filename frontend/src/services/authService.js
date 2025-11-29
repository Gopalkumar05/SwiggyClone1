// import { apiService } from './api';

// class AuthService {
//   // Login user
//   login = async (email, password) => {
//     const response = await apiService.post('/auth/login', {
//       email,
//       password,
//     });
    
//     if (response.data?.token) {
//       localStorage.setItem('token', response.data.token);
//       localStorage.setItem('user', JSON.stringify(response.data.user));
//     }
    
//     return response;
//   };

//   // Register new user
//   register = async (userData) => {
//     const response = await apiService.post('/auth/register', userData);
    
//     if (response.data?.token) {
//       localStorage.setItem('token', response.data.token);
//       localStorage.setItem('user', JSON.stringify(response.data.user));
//     }
    
//     return response;
//   };

//   // Get user profile
//   getProfile = async () => {
//     const response = await apiService.get('/auth/profile');
//     return response;
//   };

//   // Update user profile
//   updateProfile = async (profileData) => {
//     const response = await apiService.put('/auth/profile', profileData);
    
//     if (response.data?.user) {
//       localStorage.setItem('user', JSON.stringify(response.data.user));
//     }
    
//     return response;
//   };

//   // Update password
//   updatePassword = async (currentPassword, newPassword) => {
//     const response = await apiService.put('/auth/password', {
//       currentPassword,
//       newPassword,
//     });
//     return response;
//   };

//   // Forgot password
//   forgotPassword = async (email) => {
//     const response = await apiService.post('/auth/forgot-password', { email });
//     return response;
//   };

//   // Reset password
//   resetPassword = async (token, newPassword) => {
//     const response = await apiService.post('/auth/reset-password', {
//       token,
//       newPassword,
//     });
//     return response;
//   };

//   // Verify email
//   verifyEmail = async (token) => {
//     const response = await apiService.post('/auth/verify-email', { token });
//     return response;
//   };

//   // Resend verification email
//   resendVerification = async (email) => {
//     const response = await apiService.post('/auth/resend-verification', { email });
//     return response;
//   };

//   // Logout
//   logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     return Promise.resolve();
//   };

//   // Check if user is authenticated
//   isAuthenticated = () => {
//     return !!this.getToken();
//   };

//   // Get stored token
//   getToken = () => {
//     return localStorage.getItem('token');
//   };

//   // Get user data
//   getUser = () => {
//     const user = localStorage.getItem('user');
//     return user ? JSON.parse(user) : null;
//   };

//   // Demo login for testing
//   demoLogin = async (role = 'user') => {
//     const response = await apiService.post('/auth/demo-login', { role });
    
//     if (response.data?.token) {
//       localStorage.setItem('token', response.data.token);
//       localStorage.setItem('user', JSON.stringify(response.data.user));
//     }
    
//     return response;
//   };
// }

// export const authService = new AuthService();
// export default authService;

import { apiService } from './api';

class AuthService {
  // Login user
  login = async (email, password) => {
    console.log('📤 Sending login request for:', email);
    const response = await apiService.post('/auth/login', {
      email,
      password,
    });
    
    console.log('📥 Login response received:', response);
    console.log('📊 Response structure:', {
      data: response.data,
      hasToken: !!response.data?.token,
      hasUser: !!response.data?.data?.user,
      hasDataUser: !!response.data?.data?.user
    });
    
    if (response.data?.token && response.data?.data?.user) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      console.log('💾 Token stored:', !!response.data.token);
      console.log('💾 User stored:', response.data.data.user.email);
    } else {
      console.error('❌ Invalid login response structure');
      console.error('Expected: data.token and data.data.user');
      console.error('Received:', response.data);
      throw new Error('Invalid response format from server');
    }
    
    return response;
  };

  // Register new user
  register = async (userData) => {
    console.log('📤 Sending registration request for:', userData.email);
    const response = await apiService.post('/auth/register', userData);
    
    console.log('📥 Registration response received:', response);
    console.log('📊 Response structure:', {
      data: response.data,
      hasToken: !!response.data?.token,
      hasUser: !!response.data?.data?.user
    });
    
    if (response.data?.token && response.data?.data?.user) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      console.log('💾 Token stored:', !!response.data.token);
      console.log('💾 User stored:', response.data.data.user.email);
    } else {
      console.error('❌ Invalid registration response structure');
      throw new Error('Invalid response format from server');
    }
    
    return response;
  };

  // Get user profile - with better error handling
  getProfile = async () => {
    try {
      console.log('📤 Fetching user profile...');
      const response = await apiService.get('/auth/profile');
      
      console.log('📥 Profile response:', response);
      console.log('📊 Profile structure:', {
        data: response.data,
        hasUser: !!response.data?.data?.user
      });
      
      return response;
    } catch (error) {
      console.error('❌ Error fetching profile:', error);
      // If unauthorized, clear token but don't redirect here
      if (error.response?.status === 401) {
        this.logout();
      }
      throw error;
    }
  };

  // Update user profile
  updateProfile = async (profileData) => {
    console.log('📤 Updating user profile...');
    const response = await apiService.put('/auth/profile', profileData);
    
    console.log('📥 Update profile response:', response);
    
    if (response.data?.data?.user) {
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      console.log('✅ Profile updated successfully');
    }
    
    return response;
  };

  // Logout - clear everything
  logout = () => {
    console.log('🚪 Logging out user...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return Promise.resolve();
  };

  // Check if user is authenticated
  isAuthenticated = () => {
    const token = this.getToken();
    const user = this.getUser();
    const isAuthenticated = !!(token && user);
    console.log('🔐 Authentication check:', {
      token: !!token,
      user: !!user,
      authenticated: isAuthenticated
    });
    return isAuthenticated;
  };

  // Get stored token
  getToken = () => {
    return localStorage.getItem('token');
  };

  // Get user data from localStorage
  getUser = () => {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('❌ Error parsing user data:', error);
      this.logout();
      return null;
    }
  };
}

export const authService = new AuthService();
export default authService;