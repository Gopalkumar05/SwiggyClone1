// const { validationResult } = require('express-validator');

// // Middleware to check for validation errors
// const handleValidationErrors = (req, res, next) => {
//   const errors = validationResult(req);
  
//   if (!errors.isEmpty()) {
//     const errorMessages = errors.array().map(error => ({
//       field: error.param,
//       message: error.msg,
//       value: error.value
//     }));

//     return res.status(400).json({
//       success: false,
//       message: 'Validation failed',
//       errors: errorMessages
//     });
//   }
  
//   next();
// };

// // Sanitize input data
// const sanitizeInput = (req, res, next) => {
//   // Sanitize string fields
//   const sanitizeString = (str) => {
//     if (typeof str !== 'string') return str;
//     return str.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
//   };

//   // Sanitize request body
//   if (req.body) {
//     Object.keys(req.body).forEach(key => {
//       if (typeof req.body[key] === 'string') {
//         req.body[key] = sanitizeString(req.body[key]);
//       }
//     });
//   }

//   // Sanitize query parameters
//   if (req.query) {
//     Object.keys(req.query).forEach(key => {
//       if (typeof req.query[key] === 'string') {
//         req.query[key] = sanitizeString(req.query[key]);
//       }
//     });
//   }

//   next();
// };

// // Validate ObjectId
// const validateObjectId = (req, res, next) => {
//   const mongoose = require('mongoose');
  
//   const idParams = ['id', 'userId', 'restaurantId', 'foodId', 'orderId', 'reviewId'];
  
//   for (const param of idParams) {
//     if (req.params[param] && !mongoose.Types.ObjectId.isValid(req.params[param])) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid ${param} format`
//       });
//     }
//   }
  
//   // Check body for ObjectIds if needed
//   if (req.body.user && !mongoose.Types.ObjectId.isValid(req.body.user)) {
//     return res.status(400).json({
//       success: false,
//       message: 'Invalid user ID format'
//     });
//   }
  
//   if (req.body.restaurant && !mongoose.Types.ObjectId.isValid(req.body.restaurant)) {
//     return res.status(400).json({
//       success: false,
//       message: 'Invalid restaurant ID format'
//     });
//   }
  
//   next();
// };

// // Validate pagination parameters
// const validatePagination = (req, res, next) => {
//   const page = parseInt(req.query.page) || 1;
//   const limit = parseInt(req.query.limit) || 10;
  
//   if (page < 1) {
//     return res.status(400).json({
//       success: false,
//       message: 'Page must be greater than 0'
//     });
//   }
  
//   if (limit < 1 || limit > 100) {
//     return res.status(400).json({
//       success: false,
//       message: 'Limit must be between 1 and 100'
//     });
//   }
  
//   req.pagination = {
//     page,
//     limit,
//     skip: (page - 1) * limit
//   };
  
//   next();
// };

// // Validate location coordinates
// const validateLocation = (req, res, next) => {
//   const { lat, lng, radius } = req.query;
  
//   if (lat && lng) {
//     const latitude = parseFloat(lat);
//     const longitude = parseFloat(lng);
    
//     if (isNaN(latitude) || latitude < -90 || latitude > 90) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid latitude. Must be between -90 and 90.'
//       });
//     }
    
//     if (isNaN(longitude) || longitude < -180 || longitude > 180) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid longitude. Must be between -180 and 180.'
//       });
//     }
    
//     req.location = {
//       latitude,
//       longitude,
//       radius: radius ? parseInt(radius) : 5000 // Default 5km radius
//     };
//   }
  
//   next();
// };

// // Validate price range
// const validatePriceRange = (req, res, next) => {
//   const { minPrice, maxPrice } = req.query;
  
//   if (minPrice || maxPrice) {
//     const min = minPrice ? parseFloat(minPrice) : 0;
//     const max = maxPrice ? parseFloat(maxPrice) : Number.MAX_SAFE_INTEGER;
    
//     if (isNaN(min) || min < 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid minimum price'
//       });
//     }
    
//     if (isNaN(max) || max < 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid maximum price'
//       });
//     }
    
//     if (min > max) {
//       return res.status(400).json({
//         success: false,
//         message: 'Minimum price cannot be greater than maximum price'
//       });
//     }
    
//     req.priceRange = { min, max };
//   }
  
//   next();
// };

// // Validate rating filter
// const validateRating = (req, res, next) => {
//   const { rating } = req.query;
  
//   if (rating) {
//     const ratingValue = parseFloat(rating);
    
//     if (isNaN(ratingValue) || ratingValue < 0 || ratingValue > 5) {
//       return res.status(400).json({
//         success: false,
//         message: 'Rating must be between 0 and 5'
//       });
//     }
    
//     req.ratingFilter = ratingValue;
//   }
  
//   next();
// };

// // Validate date range
// const validateDateRange = (req, res, next) => {
//   const { startDate, endDate } = req.query;
  
//   if (startDate || endDate) {
//     const start = startDate ? new Date(startDate) : new Date(0); // Beginning of time
//     const end = endDate ? new Date(endDate) : new Date(); // Current time
    
//     if (isNaN(start.getTime())) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid start date format'
//       });
//     }
    
//     if (isNaN(end.getTime())) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid end date format'
//       });
//     }
    
//     if (start > end) {
//       return res.status(400).json({
//         success: false,
//         message: 'Start date cannot be after end date'
//       });
//     }
    
//     req.dateRange = { start, end };
//   }
  
//   next();
// };

// // Validate order status
// const validateOrderStatus = (req, res, next) => {
//   const validStatuses = [
//     'placed', 'confirmed', 'preparing', 'ready', 
//     'picked_up', 'on_the_way', 'delivered', 'cancelled'
//   ];
  
//   if (req.query.status && !validStatuses.includes(req.query.status)) {
//     return res.status(400).json({
//       success: false,
//       message: `Invalid order status. Must be one of: ${validStatuses.join(', ')}`
//     });
//   }
  
//   if (req.body.status && !validStatuses.includes(req.body.status)) {
//     return res.status(400).json({
//       success: false,
//       message: `Invalid order status. Must be one of: ${validStatuses.join(', ')}`
//     });
//   }
  
//   next();
// };

// module.exports = {
//   handleValidationErrors,
//   sanitizeInput,
//   validateObjectId,
//   validatePagination,
//   validateLocation,
//   validatePriceRange,
//   validateRating,
//   validateDateRange,
//   validateOrderStatus
// };


// const { validationResult } = require('express-validator');

// // Middleware to check for validation errors
// const handleValidationErrors = (req, res, next) => {
//   const errors = validationResult(req);
  
//   if (!errors.isEmpty()) {
//     const errorMessages = errors.array().map(error => ({
//       field: error.param,
//       message: error.msg,
//       value: error.value,
//       location: error.location
//     }));

//     return res.status(400).json({
//       success: false,
//       message: 'Validation failed',
//       errors: errorMessages
//     });
//   }
  
//   next();
// };

// // Sanitize input data
// const sanitizeInput = (req, res, next) => {
//   // Sanitize string fields
//   const sanitizeString = (str) => {
//     if (typeof str !== 'string') return str;
    
//     // Trim and remove multiple spaces
//     let sanitized = str.trim().replace(/\s+/g, ' ');
    
//     // Remove script tags and prevent XSS
//     sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    
//     // Remove potentially dangerous HTML tags
//     sanitized = sanitized.replace(/<(?:javascript|vbscript|embed|object|iframe|frame|frameset)[^>]*>/gi, '');
    
//     return sanitized;
//   };

//   // Sanitize request body
//   if (req.body) {
//     Object.keys(req.body).forEach(key => {
//       if (typeof req.body[key] === 'string') {
//         req.body[key] = sanitizeString(req.body[key]);
//       } else if (Array.isArray(req.body[key])) {
//         // Sanitize string elements in arrays
//         req.body[key] = req.body[key].map(item => 
//           typeof item === 'string' ? sanitizeString(item) : item
//         );
//       }
//     });
//   }

//   // Sanitize query parameters
//   if (req.query) {
//     Object.keys(req.query).forEach(key => {
//       if (typeof req.query[key] === 'string') {
//         req.query[key] = sanitizeString(req.query[key]);
//       }
//     });
//   }

//   // Sanitize URL parameters
//   if (req.params) {
//     Object.keys(req.params).forEach(key => {
//       if (typeof req.params[key] === 'string') {
//         req.params[key] = sanitizeString(req.params[key]);
//       }
//     });
//   }

//   next();
// };

// // Validate ObjectId
// const validateObjectId = (req, res, next) => {
//   const mongoose = require('mongoose');
  
//   // Common ID parameter names
//   const idParams = ['id', 'userId', 'restaurantId', 'foodId', 'orderId', 'reviewId', 'categoryId', 'menuId'];
  
//   // Check URL parameters
//   for (const param of idParams) {
//     if (req.params[param] && !mongoose.Types.ObjectId.isValid(req.params[param])) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid ${param} format`
//       });
//     }
//   }
  
//   // Check body for common ObjectId fields
//   const bodyIdFields = ['user', 'restaurant', 'food', 'order', 'review', 'category', 'menu'];
  
//   for (const field of bodyIdFields) {
//     if (req.body[field] && !mongoose.Types.ObjectId.isValid(req.body[field])) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid ${field} ID format`
//       });
//     }
//   }
  
//   // Check query parameters for IDs
//   for (const param of idParams) {
//     if (req.query[param] && !mongoose.Types.ObjectId.isValid(req.query[param])) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid ${param} format in query`
//       });
//     }
//   }
  
//   next();
// };

// // Validate pagination parameters
// const validatePagination = (req, res, next) => {
//   const page = parseInt(req.query.page) || 1;
//   const limit = parseInt(req.query.limit) || 10;
//   const sortBy = req.query.sortBy || 'createdAt';
//   const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
  
//   if (page < 1) {
//     return res.status(400).json({
//       success: false,
//       message: 'Page must be greater than 0'
//     });
//   }
  
//   if (limit < 1 || limit > 100) {
//     return res.status(400).json({
//       success: false,
//       message: 'Limit must be between 1 and 100'
//     });
//   }
  
//   // Validate sort fields to prevent NoSQL injection
//   const allowedSortFields = ['createdAt', 'updatedAt', 'name', 'price', 'rating', 'deliveryTime'];
//   const finalSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  
//   req.pagination = {
//     page,
//     limit,
//     skip: (page - 1) * limit,
//     sort: { [finalSortBy]: sortOrder }
//   };
  
//   next();
// };

// // Validate location coordinates
// const validateLocation = (req, res, next) => {
//   const { lat, lng, radius } = req.query;
  
//   if (lat && lng) {
//     const latitude = parseFloat(lat);
//     const longitude = parseFloat(lng);
    
//     if (isNaN(latitude) || latitude < -90 || latitude > 90) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid latitude. Must be between -90 and 90.'
//       });
//     }
    
//     if (isNaN(longitude) || longitude < -180 || longitude > 180) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid longitude. Must be between -180 and 180.'
//       });
//     }
    
//     let finalRadius = radius ? parseInt(radius) : 5000; // Default 5km radius
    
//     // Validate radius
//     if (finalRadius < 100 || finalRadius > 50000) {
//       finalRadius = 5000; // Reset to default if invalid
//     }
    
//     req.location = {
//       latitude,
//       longitude,
//       radius: finalRadius
//     };
//   }
  
//   next();
// };

// // Validate price range
// const validatePriceRange = (req, res, next) => {
//   const { minPrice, maxPrice } = req.query;
  
//   if (minPrice || maxPrice) {
//     const min = minPrice ? parseFloat(minPrice) : 0;
//     const max = maxPrice ? parseFloat(maxPrice) : Number.MAX_SAFE_INTEGER;
    
//     if (isNaN(min) || min < 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid minimum price'
//       });
//     }
    
//     if (isNaN(max) || max < 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid maximum price'
//       });
//     }
    
//     if (min > max) {
//       return res.status(400).json({
//         success: false,
//         message: 'Minimum price cannot be greater than maximum price'
//       });
//     }
    
//     req.priceRange = { min, max };
//   }
  
//   next();
// };

// // Validate rating filter
// const validateRating = (req, res, next) => {
//   const { minRating, maxRating, rating } = req.query;
  
//   // Support both single rating and range
//   if (rating) {
//     const ratingValue = parseFloat(rating);
    
//     if (isNaN(ratingValue) || ratingValue < 0 || ratingValue > 5) {
//       return res.status(400).json({
//         success: false,
//         message: 'Rating must be between 0 and 5'
//       });
//     }
    
//     req.ratingFilter = { min: ratingValue, max: 5 };
//   }
  
//   // Handle rating range
//   if (minRating || maxRating) {
//     const min = minRating ? parseFloat(minRating) : 0;
//     const max = maxRating ? parseFloat(maxRating) : 5;
    
//     if (isNaN(min) || min < 0 || min > 5) {
//       return res.status(400).json({
//         success: false,
//         message: 'Minimum rating must be between 0 and 5'
//       });
//     }
    
//     if (isNaN(max) || max < 0 || max > 5) {
//       return res.status(400).json({
//         success: false,
//         message: 'Maximum rating must be between 0 and 5'
//       });
//     }
    
//     if (min > max) {
//       return res.status(400).json({
//         success: false,
//         message: 'Minimum rating cannot be greater than maximum rating'
//       });
//     }
    
//     req.ratingFilter = { min, max };
//   }
  
//   next();
// };

// // Validate date range
// const validateDateRange = (req, res, next) => {
//   const { startDate, endDate } = req.query;
  
//   if (startDate || endDate) {
//     const start = startDate ? new Date(startDate) : new Date(0); // Beginning of time
//     const end = endDate ? new Date(endDate) : new Date(); // Current time
    
//     if (isNaN(start.getTime())) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid start date format. Use ISO format (YYYY-MM-DD)'
//       });
//     }
    
//     if (isNaN(end.getTime())) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid end date format. Use ISO format (YYYY-MM-DD)'
//       });
//     }
    
//     if (start > end) {
//       return res.status(400).json({
//         success: false,
//         message: 'Start date cannot be after end date'
//       });
//     }
    
//     // Prevent dates too far in the future
//     const maxFutureDate = new Date();
//     maxFutureDate.setFullYear(maxFutureDate.getFullYear() + 1);
    
//     if (end > maxFutureDate) {
//       return res.status(400).json({
//         success: false,
//         message: 'End date cannot be more than 1 year in the future'
//       });
//     }
    
//     req.dateRange = { start, end };
//   }
  
//   next();
// };

// // Validate files before upload
// const validateFilesBeforeUpload = (req, res, next) => {
//   // Check if files are provided and validate them
//   if (req.files && req.files.length > 0) {
//     const maxSize = 5 * 1024 * 1024; // 5MB
//     const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
//     for (const file of req.files) {
//       // Check file type
//       if (!allowedTypes.includes(file.mimetype)) {
//         return res.status(400).json({
//           success: false,
//           message: `Invalid file type: ${file.originalname}. Only JPEG, PNG, JPG, WEBP are allowed.`
//         });
//       }
      
//       // Check file size
//       if (file.size > maxSize) {
//         return res.status(400).json({
//           success: false,
//           message: `File too large: ${file.originalname}. Maximum size is 5MB.`
//         });
//       }
      
//       // Check filename for potential security issues
//       if (/[<>:"/\\|?*]/.test(file.originalname)) {
//         return res.status(400).json({
//           success: false,
//           message: `Invalid filename: ${file.originalname}. Filename contains invalid characters.`
//         });
//       }
//     }
//   }
  
//   next();
// };

// // Validate order status
// const validateOrderStatus = (req, res, next) => {
//   const validStatuses = [
//     'placed', 'confirmed', 'preparing', 'ready', 
//     'picked_up', 'on_the_way', 'delivered', 'cancelled'
//   ];
  
//   if (req.query.status && !validStatuses.includes(req.query.status)) {
//     return res.status(400).json({
//       success: false,
//       message: `Invalid order status. Must be one of: ${validStatuses.join(', ')}`
//     });
//   }
  
//   if (req.body.status && !validStatuses.includes(req.body.status)) {
//     return res.status(400).json({
//       success: false,
//       message: `Invalid order status. Must be one of: ${validStatuses.join(', ')}`
//     });
//   }
  
//   next();
// };

// // Validate email format
// const validateEmail = (req, res, next) => {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
//   if (req.body.email && !emailRegex.test(req.body.email)) {
//     return res.status(400).json({
//       success: false,
//       message: 'Please provide a valid email address'
//     });
//   }
  
//   next();
// };

// // Validate phone number (Indian format)
// const validatePhone = (req, res, next) => {
//   const phoneRegex = /^[6-9]\d{9}$/;
  
//   if (req.body.phone && !phoneRegex.test(req.body.phone.replace(/\D/g, ''))) {
//     return res.status(400).json({
//       success: false,
//       message: 'Please provide a valid Indian phone number'
//     });
//   }
  
//   next();
// };

// // Validate password strength
// const validatePassword = (req, res, next) => {
//   if (req.body.password) {
//     const password = req.body.password;
    
//     if (password.length < 8) {
//       return res.status(400).json({
//         success: false,
//         message: 'Password must be at least 8 characters long'
//       });
//     }
    
//     if (!/(?=.*[a-z])/.test(password)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Password must contain at least one lowercase letter'
//       });
//     }
    
//     if (!/(?=.*[A-Z])/.test(password)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Password must contain at least one uppercase letter'
//       });
//     }
    
//     if (!/(?=.*\d)/.test(password)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Password must contain at least one number'
//       });
//     }
//   }
  
//   next();
// };

// module.exports = {
//   handleValidationErrors,
//   sanitizeInput,
//   validateObjectId,
//   validatePagination,
//   validateLocation,
//   validatePriceRange,
//   validateRating,
//   validateDateRange,
//   validateOrderStatus,
//   validateFilesBeforeUpload,
//   validateEmail,
//   validatePhone,
//   validatePassword
// };

// middleware/validation.js
const { validationResult } = require("express-validator");
const mongoose = require("mongoose");

/* ---------------------------------------------------
   SEND VALIDATION ERRORS
--------------------------------------------------- */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({
        field: e.param,
        message: e.msg,
      })),
    });
  }

  next();
};

/* ---------------------------------------------------
   SANITIZE INPUT (SAFE)
--------------------------------------------------- */
const sanitizeInput = (req, res, next) => {
  const clean = (str) => {
    if (typeof str !== "string") return str;
    return str
      .trim()
      .replace(/\s+/g, " ")
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
      .replace(/<(iframe|embed|object|javascript)[^>]*>/gi, "");
  };

  const sanitize = (obj) => {
    if (!obj || typeof obj !== "object") return;

    Object.keys(obj).forEach((key) => {
      if (typeof obj[key] === "string") obj[key] = clean(obj[key]);
      else if (Array.isArray(obj[key]))
        obj[key] = obj[key].map((item) => (typeof item === "string" ? clean(item) : item));
      else if (typeof obj[key] === "object") sanitize(obj[key]);
    });
  };

  sanitize(req.body);
  sanitize(req.query);
  sanitize(req.params);

  next();
};

/* ---------------------------------------------------
   FIXED ObjectId VALIDATOR (NEVER CHECK BODY)
--------------------------------------------------- */
const validateObjectId = (req, res, next) => {
  const ids = ["id", "restaurantId", "orderId", "foodId", "reviewId"];

  for (const key of ids) {
    if (req.params[key] && !mongoose.Types.ObjectId.isValid(req.params[key])) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${key} format`,
      });
    }
  }

  next();
};

/* ---------------------------------------------------
   PAGINATION
--------------------------------------------------- */
const validatePagination = (req, res, next) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);

  if (page < 1)
    return res.status(400).json({ success: false, message: "Invalid page number" });

  if (limit < 1 || limit > 100)
    return res.status(400).json({ success: false, message: "Limit must be 1–100" });

  req.pagination = { page, limit, skip: (page - 1) * limit };
  next();
};

/* ---------------------------------------------------
   LOCATION
--------------------------------------------------- */
const validateLocation = (req, res, next) => {
  const { lat, lng, radius } = req.query;

  if (lat && lng) {
    const la = parseFloat(lat);
    const ln = parseFloat(lng);

    if (isNaN(la) || la < -90 || la > 90)
      return res.status(400).json({ success: false, message: "Invalid latitude" });

    if (isNaN(ln) || ln < -180 || ln > 180)
      return res.status(400).json({ success: false, message: "Invalid longitude" });

    req.location = { lat: la, lng: ln, radius: Number(radius) || 5000 };
  }

  next();
};

/* ---------------------------------------------------
   PRICE RANGE
--------------------------------------------------- */
const validatePriceRange = (req, res, next) => {
  const { minPrice, maxPrice } = req.query;

  if (minPrice || maxPrice) {
    const min = parseFloat(minPrice || 0);
    const max = parseFloat(maxPrice || 9999999);

    if (min < 0 || max < 0)
      return res.status(400).json({ success: false, message: "Invalid price range" });

    if (min > max)
      return res.status(400).json({ success: false, message: "Minimum cannot exceed maximum" });

    req.priceRange = { min, max };
  }

  next();
};

/* ---------------------------------------------------
   RATING
--------------------------------------------------- */
const validateRating = (req, res, next) => {
  if (req.query.rating) {
    const r = Number(req.query.rating);
    if (isNaN(r) || r < 0 || r > 5)
      return res.status(400).json({ success: false, message: "Rating must be 0–5" });
  }
  next();
};

module.exports = {
  handleValidationErrors,
  sanitizeInput,
  validateObjectId,
  validatePagination,
  validateLocation,
  validatePriceRange,
  validateRating,
};
