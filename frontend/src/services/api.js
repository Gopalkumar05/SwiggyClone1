
// import axios from 'axios';

// // Create axios instance with default config
// const api = axios.create({
//   baseURL: 'http://localhost:5000/api',
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor to handle common errors
// api.interceptors.response.use(
//   (response) => {
//     // Return the complete response object, not just data
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       const { status, data } = error.response;
      
//       switch (status) {
//         case 401:
//           // Only redirect if not on login page and not already redirecting
//           if (!window.location.pathname.includes('/login') && 
//               !window.location.pathname.includes('/register')) {
//             console.log('Authentication failed, redirecting to login...');
//             localStorage.removeItem('token');
//             localStorage.removeItem('user');
//             // Use setTimeout to avoid React state updates during render
//             setTimeout(() => {
//               window.location.href = '/login?session=expired';
//             }, 100);
//           }
//           break;
//         case 403:
//           throw new Error(data.message || 'You do not have permission to perform this action');
//         case 404:
//           throw new Error(data.message || 'Resource not found');
//         case 422:
//           throw new Error(data.errors?.[0]?.msg || data.message || 'Validation failed');
//         case 429:
//           throw new Error('Too many requests. Please try again later.');
//         case 500:
//           throw new Error(data.message || 'Server error. Please try again later.');
//         default:
//           throw new Error(data.message || 'Something went wrong');
//       }
//     } else if (error.request) {
//       throw new Error('Network error. Please check your connection.');
//     } else {
//       throw new Error(error.message || 'Something went wrong');
//     }
    
//     return Promise.reject(error);
//   }
// );

// // API methods
// export const apiService = {
//   get: (url, params = {}) => api.get(url, { params }),
//   post: (url, data = {}) => api.post(url, data),
//   put: (url, data = {}) => api.put(url, data),
//   patch: (url, data = {}) => api.patch(url, data),
//   delete: (url) => api.delete(url),
//   upload: (url, formData, onUploadProgress) => 
//     api.post(url, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//       onUploadProgress,
//     }),
// };

// export default api;

import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 30000, // Increased timeout for file uploads
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request for debugging (optional)
    console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data,
      params: config.params,
      headers: config.headers
    });
    
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} - Status: ${response.status}`);
    return response;
  },
  (error) => {
    console.error('❌ Response error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          // Handle validation errors with detailed messages
          if (data.errors && Array.isArray(data.errors)) {
            const errorMessages = data.errors.map(err => err.message || err.msg).join(', ');
            throw new Error(errorMessages);
          }
          throw new Error(data.message || 'Bad request');
        case 401:
          // Only redirect if not on login page and not already redirecting
          if (!window.location.pathname.includes('/login') && 
              !window.location.pathname.includes('/register')) {
            console.log('Authentication failed, redirecting to login...');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Use setTimeout to avoid React state updates during render
            setTimeout(() => {
              window.location.href = '/login?session=expired';
            }, 100);
          }
          throw new Error(data.message || 'Authentication failed');
        case 403:
          throw new Error(data.message || 'You do not have permission to perform this action');
        case 404:
          throw new Error(data.message || 'Resource not found');
        case 422:
          // Handle validation errors with more detail
          if (data.errors && Array.isArray(data.errors)) {
            const errorMessages = data.errors.map(err => err.msg || err.message).join(', ');
            throw new Error(errorMessages);
          }
          throw new Error(data.message || 'Validation failed');
        case 429:
          throw new Error('Too many requests. Please try again later.');
        case 500:
          throw new Error(data.message || 'Server error. Please try again later.');
        default:
          throw new Error(data.message || 'Something went wrong');
      }
    } else if (error.request) {
      throw new Error('Network error. Please check your connection.');
    } else {
      throw new Error(error.message || 'Something went wrong');
    }
  }
);

// API methods
export const apiService = {
  get: (url, params = {}) => api.get(url, { params }),
  
  post: (url, data = {}, config = {}) => {
    // Handle FormData separately to avoid setting Content-Type
    if (data instanceof FormData) {
      return api.post(url, data, {
        ...config,
        headers: {
          ...config.headers,
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    return api.post(url, data, config);
  },
  
  put: (url, data = {}, config = {}) => {
    if (data instanceof FormData) {
      return api.put(url, data, {
        ...config,
        headers: {
          ...config.headers,
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    return api.put(url, data, config);
  },
  
  patch: (url, data = {}) => api.patch(url, data),
  delete: (url) => api.delete(url),
  
  // Enhanced upload method with better progress handling
  upload: (url, formData, onUploadProgress = null) => {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60000, // Longer timeout for large files
    };

    if (onUploadProgress) {
      config.onUploadProgress = onUploadProgress;
    }

    return api.post(url, formData, config);
  },
};

export default api;