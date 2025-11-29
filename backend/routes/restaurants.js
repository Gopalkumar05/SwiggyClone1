

// const express = require('express');
// const {
//   getRestaurants,
//   getRestaurant,
//   getRestaurantMenu,
//   createRestaurant,
//   updateRestaurant,
//   deleteRestaurant,
//   getFeaturedRestaurants,
//   getPopularCuisines,
//   searchRestaurants,
//   toggleFavorite,
//   getFavoriteRestaurants,
//   updateRestaurantStatus
// } = require('../controllers/restaurantController');
// const {
//   protect,
//   authorize,
//   optionalAuth
// } = require('../middleware/auth');
// const {
//   handleValidationErrors,
//   sanitizeInput,
//   validatePagination,
//   validateLocation,
//   validatePriceRange,
//   validateRating,
//   validateObjectId
// } = require('../middleware/validation');
// const { 
//   uploadMultiple, 
//   processUploadedFiles,
//   cleanupUploadedFiles 
// } = require('../middleware/upload');

// const router = express.Router();

// // Validation rules
// const { body, param } = require('express-validator');

// // ✅ FIX: COMMENT OUT ALL VALIDATION TEMPORARILY
// const createRestaurantValidation = [
//   // body('name')
//   //   .trim()
//   //   .isLength({ min: 3, max: 100 })
//   //   .withMessage('Restaurant name must be between 3 and 100 characters'),
//   // body('description')
//   //   .trim()
//   //   .isLength({ min: 10, max: 500 })
//   //   .withMessage('Description must be between 10 and 500 characters'),
  
//   // ✅ MAIN FIX: CUISINE VALIDATION COMMENT KARNA HAI
//   // body('cuisine')
//   //   .isArray({ min: 1 })
//   //   .withMessage('Please select at least one cuisine')
//   //   .custom((cuisines) => {
//   //     const validCuisines = cuisines.every(cuisine => 
//   //       typeof cuisine === 'string' && cuisine.trim().length > 0 && cuisine.trim().length <= 50
//   //     );
//   //     if (!validCuisines) {
//   //       throw new Error('Each cuisine must be a non-empty string (max 50 characters)');
//   //     }
//   //     return true;
//   //   }),
  
//   // body('address.street')
//   //   .trim()
//   //   .isLength({ min: 10, max: 200 })
//   //   .withMessage('Street address must be between 10 and 200 characters'),
//   // body('address.city')
//   //   .trim()
//   //   .isLength({ min: 2, max: 50 })
//   //   .withMessage('City must be between 2 and 50 characters'),
//   // body('address.state')
//   //   .trim()
//   //   .isLength({ min: 2, max: 50 })
//   //   .withMessage('State must be between 2 and 50 characters'),
//   // body('address.pincode')
//   //   .matches(/^\d{6}$/)
//   //   .withMessage('Please enter a valid 6-digit pincode'),
//   // body('contact.phone')
//   //   .matches(/^[6-9]\d{9}$/)
//   //   .withMessage('Please enter a valid 10-digit phone number'),
//   // body('contact.email')
//   //   .isEmail()
//   //   .withMessage('Please enter a valid email')
//   //   .normalizeEmail(),
//   // body('deliveryTime.min')
//   //   .isInt({ min: 10, max: 120 })
//   //   .withMessage('Minimum delivery time must be between 10 and 120 minutes'),
//   // body('deliveryTime.max')
//   //   .isInt({ min: 15, max: 180 })
//   //   .withMessage('Maximum delivery time must be between 15 and 180 minutes'),
//   // body('deliveryCharge')
//   //   .isFloat({ min: 0, max: 500 })
//   //   .withMessage('Delivery charge must be between 0 and 500'),
//   // body('minOrderAmount')
//   //   .isFloat({ min: 0, max: 10000 })
//   //   .withMessage('Minimum order amount must be between 0 and 10000'),
//   // body('isActive')
//   //   .optional()
//   //   .isBoolean()
//   //   .withMessage('isActive must be a boolean value'),
//   // body('isVeg')
//   //   .optional()
//   //   .isBoolean()
//   //   .withMessage('isVeg must be a boolean value')
// ];

// // ✅ FIX: EMPTY VALIDATION FOR UPDATE
// const updateRestaurantValidation = [
//   // Remove all validation temporarily
// ];

// // ID parameter validation (keep this as it's working)
// const idValidation = [
//   param('id')
//     .isMongoId()
//     .withMessage('Invalid restaurant ID format')
// ];

// // Public routes
// router.get('/',
//   sanitizeInput,
//   validatePagination,
//   validateLocation,
//   validatePriceRange,
//   validateRating,
//   getRestaurants
// );

// router.get('/featured',
//   sanitizeInput,
//   validateLocation,
//   getFeaturedRestaurants
// );

// router.get('/cuisines',
//   sanitizeInput,
//   validateLocation,
//   getPopularCuisines
// );

// router.get('/search',
//   sanitizeInput,
//   validatePagination,
//   validateLocation,
//   validatePriceRange,
//   validateRating,
//   searchRestaurants
// );

// router.get('/:id',
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   getRestaurant
// );

// router.get('/:id/menu',
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   getRestaurantMenu
// );

// // Protected routes - CREATE RESTAURANT (FIXED ORDER)
// router.post('/',
//   protect,
//   authorize('restaurant_owner', 'admin'),
//   // First handle file upload
//   uploadMultiple('images', 5),
//   processUploadedFiles,
//   cleanupUploadedFiles,
//   // Then sanitize input
//   sanitizeInput,
//   // ✅ FIX: REMOVE VALIDATION TEMPORARILY
//   // createRestaurantValidation,
//   // handleValidationErrors,
//   // Finally create restaurant
//   createRestaurant
// );

// router.get('/user',
//   protect,
//   async (req, res) => {
//     try {
//       const restaurants = await Restaurant.find({ owner: req.user.id });

//       res.status(200).json({
//         success: true,
//         restaurants
//       });
//     } catch (error) {
//       res.status(500).json({
//         success: false,
//         message: 'Error fetching user restaurants'
//       });
//     }
//   }
// );

// // UPDATE RESTAURANT (FIXED ORDER)
// router.put('/:id',
//   protect,
//   authorize('restaurant_owner', 'admin'),
//   // Validate ID first
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   // Then handle file upload
//   uploadMultiple('images', 5),
//   processUploadedFiles,
//   cleanupUploadedFiles,
//   // ✅ FIX: REMOVE VALIDATION TEMPORARILY
//   // updateRestaurantValidation,
//   // handleValidationErrors,
//   // Finally update restaurant
//   updateRestaurant
// );

// router.patch('/:id',
//   protect,
//   authorize('restaurant_owner', 'admin'),
//   // Validate ID first
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   // Then handle file upload
//   uploadMultiple('images', 5),
//   processUploadedFiles,
//   cleanupUploadedFiles,
//   // ✅ FIX: REMOVE VALIDATION TEMPORARILY
//   // updateRestaurantValidation,
//   // handleValidationErrors,
//   // Finally update restaurant
//   updateRestaurant
// );

// router.delete('/:id',
//   protect,
//   authorize('restaurant_owner', 'admin'),
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   deleteRestaurant
// );

// router.post('/:id/favorite',
//   protect,
//   sanitizeInput,
//   idValidation,
//   handleValidationErrors,
//   validateObjectId,
//   toggleFavorite
// );

// router.get('/user/favorites',
//   protect,
//   sanitizeInput,
//   validatePagination,
//   getFavoriteRestaurants
// );

// // Health check route
// router.get('/health/status', (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: 'Restaurants service is healthy',
//     timestamp: new Date().toISOString()
//   });
// });

// // Test uploads directory
// router.get('/test/uploads', (req, res) => {
//   const fs = require('fs');
//   const path = require('path');
  
//   const uploadsPath = path.join(__dirname, '..', 'uploads');
//   const restaurantsPath = path.join(__dirname, '..', 'uploads', 'restaurants');
  
//   const info = {
//     uploadsExists: fs.existsSync(uploadsPath),
//     restaurantsExists: fs.existsSync(restaurantsPath),
//     uploadsPath: uploadsPath,
//     restaurantsPath: restaurantsPath,
//     filesInRestaurants: fs.existsSync(restaurantsPath) ? 
//       fs.readdirSync(restaurantsPath) : []
//   };
  
//   res.json(info);
// });

// module.exports = router;


const express = require('express');
const {
  getRestaurants,
  getRestaurant,
  getRestaurantMenu,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getFeaturedRestaurants,
  getPopularCuisines,
  searchRestaurants,
  toggleFavorite,
  getFavoriteRestaurants,
  updateRestaurantStatus
} = require('../controllers/restaurantController');

const {
  protect,
  authorize
} = require('../middleware/auth');

const {
  sanitizeInput,
  validatePagination,
  validateLocation,
  validatePriceRange,
  validateRating,
  validateObjectId
} = require('../middleware/validation');

const { 
  uploadMultiple, 
  processUploadedFiles,
  cleanupUploadedFiles 
} = require('../middleware/upload');

const { param } = require('express-validator');
const Restaurant = require('../models/Restaurant');

const router = express.Router();

/* ------------------------ ID VALIDATION ------------------------ */
const idValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid restaurant ID')
];

/* ------------------------ PUBLIC ROUTES ------------------------ */

router.get('/',
  sanitizeInput,
  validatePagination,
  validateLocation,
  validatePriceRange,
  validateRating,
  getRestaurants
);

router.get('/featured',
  sanitizeInput,
  validateLocation,
  getFeaturedRestaurants
);

router.get('/cuisines',
  sanitizeInput,
  validateLocation,
  getPopularCuisines
);

router.get('/search',
  sanitizeInput,
  validatePagination,
  validateLocation,
  validatePriceRange,
  validateRating,
  searchRestaurants
);

/* ------------------------ USER RESTAURANTS (KEEP ABOVE :id!) ------------------------ */

router.get('/user',
  protect,
  async (req, res) => {
    try {
      const restaurants = await Restaurant.find({ owner: req.user.id });

      res.status(200).json({
        success: true,
        restaurants
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching user restaurants'
      });
    }
  }
);

/* ------------------------ FAVORITES (ALSO ABOVE :id!) ------------------------ */

router.get('/user/favorites',
  protect,
  sanitizeInput,
  validatePagination,
  getFavoriteRestaurants
);

/* ------------------------ SINGLE RESTAURANT ------------------------ */

router.get('/:id',
  sanitizeInput,
  idValidation,
  validateObjectId,
  getRestaurant
);

router.get('/:id/menu',
  sanitizeInput,
  idValidation,
  validateObjectId,
  getRestaurantMenu
);

/* ------------------------ CREATE RESTAURANT ------------------------ */

router.post('/',
  protect,
  authorize('restaurant_owner', 'admin'),
  uploadMultiple('images', 5),
  processUploadedFiles,
  cleanupUploadedFiles,
  sanitizeInput,
  createRestaurant
);

/* ------------------------ UPDATE RESTAURANT ------------------------ */

router.put('/:id',
  protect,
  authorize('restaurant_owner', 'admin'),
  sanitizeInput,
  idValidation,
  validateObjectId,
  uploadMultiple('images', 5),
  processUploadedFiles,
  cleanupUploadedFiles,
  updateRestaurant
);

router.patch('/:id',
  protect,
  authorize('restaurant_owner', 'admin'),
  sanitizeInput,
  idValidation,
  validateObjectId,
  uploadMultiple('images', 5),
  processUploadedFiles,
  cleanupUploadedFiles,
  updateRestaurant
);

/* ------------------------ DELETE RESTAURANT ------------------------ */

router.delete('/:id',
  protect,
  authorize('restaurant_owner', 'admin'),
  sanitizeInput,
  idValidation,
  validateObjectId,
  deleteRestaurant
);

/* ------------------------ FAVORITE TOGGLE ------------------------ */

router.post('/:id/favorite',
  protect,
  sanitizeInput,
  idValidation,
  validateObjectId,
  toggleFavorite
);

/* ------------------------ STATUS UPDATE ------------------------ */

router.patch('/:id/status',
  protect,
  authorize('restaurant_owner', 'admin'),
  sanitizeInput,
  idValidation,
  validateObjectId,
  updateRestaurantStatus
);

/* ------------------------ HEALTH CHECK ------------------------ */

router.get('/health/status', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Restaurants service is healthy',
    timestamp: new Date().toISOString()
  });
});

/* ------------------------ TEST UPLOAD PATH ------------------------ */

router.get('/test/uploads', (req, res) => {
  const fs = require('fs');
  const path = require('path');
  
  const uploadsPath = path.join(__dirname, '..', 'uploads');
  const restaurantsPath = path.join(__dirname, '..', 'uploads', 'restaurants');
  
  res.json({
    uploadsExists: fs.existsSync(uploadsPath),
    restaurantsExists: fs.existsSync(restaurantsPath),
    uploadsPath,
    restaurantsPath,
    filesInRestaurants: fs.existsSync(restaurantsPath)
      ? fs.readdirSync(restaurantsPath)
      : []
  });
});

module.exports = router;
