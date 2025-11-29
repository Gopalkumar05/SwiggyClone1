import { ORDER_STATUS, PAYMENT_METHODS, FOOD_TYPES, STORAGE_KEYS } from './constants';

// Format currency (Indian Rupees)
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format date
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };

  return new Date(date).toLocaleDateString('en-IN', { ...defaultOptions, ...options });
};

// Format time
export const formatTime = (date, options = {}) => {
  const defaultOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  return new Date(date).toLocaleTimeString('en-IN', { ...defaultOptions, ...options });
};

// Format date and time
export const formatDateTime = (date) => {
  return `${formatDate(date)} at ${formatTime(date)}`;
};

// Calculate delivery time
export const calculateDeliveryTime = (deliveryTime, preparationTime = 15) => {
  const now = new Date();
  const totalMinutes = deliveryTime + preparationTime;
  const deliveryDate = new Date(now.getTime() + totalMinutes * 60000);
  return formatTime(deliveryDate);
};

// Calculate order progress percentage
export const calculateOrderProgress = (orderStatus) => {
  const statusOrder = Object.values(ORDER_STATUS);
  const currentIndex = statusOrder.indexOf(orderStatus);
  const totalSteps = statusOrder.length - 1; // Exclude cancelled

  if (currentIndex === -1 || orderStatus === ORDER_STATUS.CANCELLED) {
    return 0;
  }

  return Math.round((currentIndex / totalSteps) * 100);
};

// Get order status color
export const getOrderStatusColor = (status) => {
  const colors = {
    [ORDER_STATUS.PLACED]: 'blue',
    [ORDER_STATUS.CONFIRMED]: 'yellow',
    [ORDER_STATUS.PREPARING]: 'orange',
    [ORDER_STATUS.READY]: 'purple',
    [ORDER_STATUS.PICKED_UP]: 'indigo',
    [ORDER_STATUS.ON_THE_WAY]: 'green',
    [ORDER_STATUS.DELIVERED]: 'gray',
    [ORDER_STATUS.CANCELLED]: 'red',
  };

  return colors[status] || 'gray';
};

// Get payment method label
export const getPaymentMethodLabel = (method) => {
  const labels = {
    [PAYMENT_METHODS.CASH]: 'Cash on Delivery',
    [PAYMENT_METHODS.CARD]: 'Credit/Debit Card',
    [PAYMENT_METHODS.UPI]: 'UPI',
    [PAYMENT_METHODS.WALLET]: 'Wallet',
    [PAYMENT_METHODS.NETBANKING]: 'Net Banking',
  };

  return labels[method] || method;
};

// Get food type color and icon
export const getFoodTypeInfo = (foodType) => {
  const info = {
    [FOOD_TYPES.VEG]: { color: 'green', icon: '🟢' },
    [FOOD_TYPES.NON_VEG]: { color: 'red', icon: '🔴' },
    [FOOD_TYPES.VEGAN]: { color: 'blue', icon: '🔵' },
  };

  return info[foodType] || { color: 'gray', icon: '⚪' };
};

// Calculate cart total
export const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    const price = item.food.discountPrice || item.food.price;
    return total + (price * item.quantity);
  }, 0);
};

// Calculate final amount with taxes and delivery
export const calculateFinalAmount = (subtotal, deliveryCharge = 0, taxRate = 5) => {
  const taxAmount = (subtotal * taxRate) / 100;
  return subtotal + deliveryCharge + taxAmount;
};

// Generate random order ID
export const generateOrderId = () => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `ORD${timestamp}${random}`;
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Local storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error);
      return null;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} in localStorage:`, error);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      return false;
    }
  },

  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },
};

// URL parameter helpers
export const urlParams = {
  get: (key) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(key);
  },

  set: (key, value) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set(key, value);
    window.history.replaceState({}, '', `${window.location.pathname}?${urlParams}`);
  },

  remove: (key) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.delete(key);
    window.history.replaceState({}, '', `${window.location.pathname}?${urlParams}`);
  },

  getAll: () => {
    const urlParams = new URLSearchParams(window.location.search);
    const params = {};
    for (const [key, value] of urlParams) {
      params[key] = value;
    }
    return params;
  },
};

// String helpers
export const strings = {
  capitalize: (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  truncate: (str, length = 50) => {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  },

  slugify: (str) => {
    return str
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/--+/g, '-')
      .replace(/^-+/, '')
      .replace(/-+$/, '');
  },

  sanitize: (str) => {
    return str.replace(/[<>]/g, '');
  },
};

// Number helpers
export const numbers = {
  format: (num, decimals = 0) => {
    return new Intl.NumberFormat('en-IN').format(Number(num).toFixed(decimals));
  },

  round: (num, decimals = 2) => {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },

  random: (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
};

// Array helpers
export const arrays = {
  unique: (arr) => {
    return [...new Set(arr)];
  },

  shuffle: (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  chunk: (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },

  sortBy: (arr, key, order = 'asc') => {
    return [...arr].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      
      if (order === 'desc') {
        return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
      }
      return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
    });
  },
};

// Object helpers
export const objects = {
  isEmpty: (obj) => {
    return Object.keys(obj).length === 0;
  },

  pick: (obj, keys) => {
    const picked = {};
    keys.forEach(key => {
      if (key in obj) {
        picked[key] = obj[key];
      }
    });
    return picked;
  },

  omit: (obj, keys) => {
    const omitted = { ...obj };
    keys.forEach(key => {
      delete omitted[key];
    });
    return omitted;
  },

  deepClone: (obj) => {
    return JSON.parse(JSON.stringify(obj));
  },
};

// Validation helpers
export const validation = {
  isEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  isPhone: (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  },

  isRequired: (value) => {
    return value !== null && value !== undefined && value !== '';
  },

  isMinLength: (value, min) => {
    return value.length >= min;
  },

  isMaxLength: (value, max) => {
    return value.length <= max;
  },
};

export default {
  formatCurrency,
  formatDate,
  formatTime,
  formatDateTime,
  calculateDeliveryTime,
  calculateOrderProgress,
  getOrderStatusColor,
  getPaymentMethodLabel,
  getFoodTypeInfo,
  calculateCartTotal,
  calculateFinalAmount,
  generateOrderId,
  debounce,
  throttle,
  storage,
  urlParams,
  strings,
  numbers,
  arrays,
  objects,
  validation,
};