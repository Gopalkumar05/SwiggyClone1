// // API Configuration
// export const API_CONFIG = {
//   BASE_URL:  'http://localhost:5000/api',
//   TIMEOUT: 10000,
//   UPLOAD_TIMEOUT: 30000,
// };

// // App Configuration
// export const APP_CONFIG = {
//   NAME: 'Swiggy Clone',
//   VERSION: '1.0.0',
//   DESCRIPTION: 'Food delivery application clone',
//   SUPPORT_EMAIL: 'support@swiggyclone.com',
//   SUPPORT_PHONE: '+1-800-123-4567',
// };

// // Order Status Constants
// export const ORDER_STATUS = {
//   PLACED: 'placed',
//   CONFIRMED: 'confirmed',
//   PREPARING: 'preparing',
//   READY: 'ready',
//   PICKED_UP: 'picked_up',
//   ON_THE_WAY: 'on_the_way',
//   DELIVERED: 'delivered',
//   CANCELLED: 'cancelled',
// };

// export const ORDER_STATUS_LABELS = {
//   [ORDER_STATUS.PLACED]: 'Order Placed',
//   [ORDER_STATUS.CONFIRMED]: 'Order Confirmed',
//   [ORDER_STATUS.PREPARING]: 'Preparing Food',
//   [ORDER_STATUS.READY]: 'Ready for Pickup',
//   [ORDER_STATUS.PICKED_UP]: 'Picked Up',
//   [ORDER_STATUS.ON_THE_WAY]: 'On the Way',
//   [ORDER_STATUS.DELIVERED]: 'Delivered',
//   [ORDER_STATUS.CANCELLED]: 'Cancelled',
// };

// export const ORDER_STATUS_COLORS = {
//   [ORDER_STATUS.PLACED]: 'blue',
//   [ORDER_STATUS.CONFIRMED]: 'yellow',
//   [ORDER_STATUS.PREPARING]: 'orange',
//   [ORDER_STATUS.READY]: 'purple',
//   [ORDER_STATUS.PICKED_UP]: 'indigo',
//   [ORDER_STATUS.ON_THE_WAY]: 'green',
//   [ORDER_STATUS.DELIVERED]: 'gray',
//   [ORDER_STATUS.CANCELLED]: 'red',
// };

// // Payment Methods
// export const PAYMENT_METHODS = {
//   CASH: 'cod',
//   CARD: 'card',
//   UPI: 'upi',
//   WALLET: 'wallet',
//   NETBANKING: 'netbanking',
// };

// export const PAYMENT_METHOD_LABELS = {
//   [PAYMENT_METHODS.CASH]: 'Cash on Delivery',
//   [PAYMENT_METHODS.CARD]: 'Credit/Debit Card',
//   [PAYMENT_METHODS.UPI]: 'UPI',
//   [PAYMENT_METHODS.WALLET]: 'Wallet',
//   [PAYMENT_METHODS.NETBANKING]: 'Net Banking',
// };

// // User Roles
// export const USER_ROLES = {
//   USER: 'user',
//   RESTAURANT_OWNER: 'restaurant_owner',
//   ADMIN: 'admin',
//   DELIVERY_PERSON: 'delivery_person',
// };

// // Food Types
// export const FOOD_TYPES = {
//   VEG: 'veg',
//   NON_VEG: 'non_veg',
//   VEGAN: 'vegan',
// };

// export const FOOD_TYPE_LABELS = {
//   [FOOD_TYPES.VEG]: 'Vegetarian',
//   [FOOD_TYPES.NON_VEG]: 'Non-Vegetarian',
//   [FOOD_TYPES.VEGAN]: 'Vegan',
// };

// export const FOOD_TYPE_COLORS = {
//   [FOOD_TYPES.VEG]: 'green',
//   [FOOD_TYPES.NON_VEG]: 'red',
//   [FOOD_TYPES.VEGAN]: 'blue',
// };

// // Cuisine Types
// export const CUISINE_TYPES = [
//   'North Indian',
//   'South Indian',
//   'Chinese',
//   'Italian',
//   'Mexican',
//   'American',
//   'Thai',
//   'Japanese',
//   'Korean',
//   'Mediterranean',
//   'Continental',
//   'Fast Food',
//   'Desserts',
//   'Beverages',
//   'Street Food',
//   'Barbecue',
//   'Seafood',
//   'Healthy',
//   'Fusion',
//   'Bakery',
// ];

// // Restaurant Filters
// export const RESTAURANT_FILTERS = {
//   RATING: [
//     { label: '4.0+', value: 4 },
//     { label: '3.5+', value: 3.5 },
//     { label: '3.0+', value: 3 },
//   ],
//   DELIVERY_TIME: [
//     { label: 'Fast delivery', value: 30 },
//     { label: 'Under 45 min', value: 45 },
//     { label: 'Under 60 min', value: 60 },
//   ],
//   SORT_BY: [
//     { label: 'Rating', value: 'rating' },
//     { label: 'Delivery Time', value: 'deliveryTime' },
//     { label: 'Cost: Low to High', value: 'costLowToHigh' },
//     { label: 'Cost: High to Low', value: 'costHighToLow' },
//     { label: 'Name', value: 'name' },
//   ],
// };

// // Price Ranges
// export const PRICE_RANGES = [
//   { label: '₹0 - ₹300', min: 0, max: 300 },
//   { label: '₹300 - ₹600', min: 300, max: 600 },
//   { label: '₹600 - ₹900', min: 600, max: 900 },
//   { label: '₹900+', min: 900, max: null },
// ];

// // Delivery Charges
// export const DELIVERY_CHARGES = {
//   STANDARD: 30,
//   FREE_THRESHOLD: 199,
//   DISTANCE_BASED: [
//     { maxDistance: 3, charge: 20 },
//     { maxDistance: 5, charge: 30 },
//     { maxDistance: 8, charge: 50 },
//     { maxDistance: null, charge: 80 }, // Beyond 8km
//   ],
// };

// // Tax Rates
// export const TAX_RATES = {
//   GST: 5, // 5% GST
//   SERVICE_CHARGE: 0, // Optional service charge
// };

// // Local Storage Keys
// export const STORAGE_KEYS = {
//   TOKEN: 'token',
//   USER: 'user',
//   CART: 'swiggy_clone_cart',
//   RESTAURANT: 'swiggy_clone_restaurant',
//   SEARCH_HISTORY: 'swiggy_search_history',
//   RECENT_RESTAURANTS: 'swiggy_recent_restaurants',
//   APP_SETTINGS: 'swiggy_app_settings',
//   LOCATION: 'swiggy_location',
// };

// // Error Messages
// export const ERROR_MESSAGES = {
//   NETWORK_ERROR: 'Network error. Please check your internet connection.',
//   SERVER_ERROR: 'Server error. Please try again later.',
//   UNAUTHORIZED: 'Please login to continue.',
//   FORBIDDEN: 'You do not have permission to perform this action.',
//   NOT_FOUND: 'The requested resource was not found.',
//   VALIDATION_ERROR: 'Please check your input and try again.',
//   UNKNOWN_ERROR: 'Something went wrong. Please try again.',
// };

// // Success Messages
// export const SUCCESS_MESSAGES = {
//   ORDER_PLACED: 'Order placed successfully!',
//   PROFILE_UPDATED: 'Profile updated successfully!',
//   PASSWORD_CHANGED: 'Password changed successfully!',
//   ITEM_ADDED_TO_CART: 'Item added to cart!',
//   ITEM_REMOVED_FROM_CART: 'Item removed from cart!',
//   REVIEW_ADDED: 'Review added successfully!',
// };

// // Validation Patterns
// export const VALIDATION_PATTERNS = {
//   EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//   PHONE: /^[6-9]\d{9}$/, // Indian phone numbers
//   PINCODE: /^\d{6}$/,
//   NAME: /^[a-zA-Z\s]{2,50}$/,
//   PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
// };

// // Date/Time Formats
// export const DATE_FORMATS = {
//   DISPLAY_DATE: 'DD MMM YYYY',
//   DISPLAY_TIME: 'hh:mm A',
//   DISPLAY_DATETIME: 'DD MMM YYYY, hh:mm A',
//   API_DATE: 'YYYY-MM-DD',
//   API_DATETIME: 'YYYY-MM-DDTHH:mm:ssZ',
// };

// // Map Configuration
// export const MAP_CONFIG = {
//   DEFAULT_ZOOM: 12,
//   DEFAULT_CENTER: { lat: 19.0760, lng: 72.8777 }, // Mumbai coordinates
//   MAX_ZOOM: 18,
//   MIN_ZOOM: 8,
// };

// // App Themes
// export const THEMES = {
//   LIGHT: 'light',
//   DARK: 'dark',
// };

// export default {
//   API_CONFIG,
//   APP_CONFIG,
//   ORDER_STATUS,
//   PAYMENT_METHODS,
//   USER_ROLES,
//   FOOD_TYPES,
//   CUISINE_TYPES,
//   RESTAURANT_FILTERS,
//   PRICE_RANGES,
//   DELIVERY_CHARGES,
//   TAX_RATES,
//   STORAGE_KEYS,
//   ERROR_MESSAGES,
//   SUCCESS_MESSAGES,
//   VALIDATION_PATTERNS,
//   DATE_FORMATS,
//   MAP_CONFIG,
//   THEMES,
// };