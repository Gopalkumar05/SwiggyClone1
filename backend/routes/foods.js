

// const express = require('express');
// const {
//   getFoods,
//   getFood,
//   createFood,
//   updateFood,
//   deleteFood,
//   getPopularFoods,
//   searchFoods,
//   getFoodCategories,
//   updateAvailability
// } = require('../controllers/foodController');
// const { protect, authorize } = require('../middleware/auth');
// const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
// const { uploadMultiple, processUploadedFiles } = require('../middleware/upload');
// const { body, query } = require('express-validator');

// const router = express.Router();

// // Validation rules
// const createFoodValidation = [
//   body('name')
//     .trim()
//     .isLength({ min: 2, max: 100 })
//     .withMessage('Food name must be between 2 and 100 characters'),
  
//   body('description')
//     .trim()
//     .isLength({ min: 10, max: 500 })
//     .withMessage('Description must be between 10 and 500 characters'),
  
//   body('category')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Category must be between 2 and 50 characters'),
  
//   body('price')
//     .isFloat({ min: 0 })
//     .withMessage('Price must be a positive number'),
  
//   body('discountPrice')
//     .optional()
//     .isFloat({ min: 0 })
//     .withMessage('Discount price must be a positive number'),
  
//   body('ingredients')
//     .optional()
//     .isArray()
//     .withMessage('Ingredients must be an array'),
  
//   body('isVeg')
//     .isBoolean()
//     .withMessage('isVeg must be a boolean value'),
  
//   body('isAvailable')
//     .optional()
//     .isBoolean()
//     .withMessage('isAvailable must be a boolean value'),
  
//   body('preparationTime')
//     .optional()
//     .isInt({ min: 5, max: 120 })
//     .withMessage('Preparation time must be between 5 and 120 minutes')
// ];

// // Query parameter validation
// const queryValidation = [
//   query('category')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Category must be between 2 and 50 characters'),
  
//   query('isAvailable')
//     .optional()
//     .isIn(['true', 'false', 'all'])
//     .withMessage('isAvailable must be true, false, or all'),
  
//   query('sortBy')
//     .optional()
//     .isIn(['name', 'price', 'rating', 'popular', 'order'])
//     .withMessage('sortBy must be one of: name, price, rating, popular, order'),
  
//   query('limit')
//     .optional()
//     .isInt({ min: 1, max: 50 })
//     .withMessage('Limit must be between 1 and 50')
// ];

// // Public routes
// router.get(
//   '/restaurants/:restaurantId/foods',
//   validateObjectId,
//   queryValidation,
//   handleValidationErrors,
//   getFoods
// );

// router.get(
//   '/foods/popular',
//   queryValidation,
//   handleValidationErrors,
//   getPopularFoods
// );

// router.get(
//   '/foods/search',
//   [
//     query('q')
//       .trim()
//       .isLength({ min: 2 })
//       .withMessage('Search query must be at least 2 characters'),
//     query('limit')
//       .optional()
//       .isInt({ min: 1, max: 50 })
//       .withMessage('Limit must be between 1 and 50')
//   ],
//   handleValidationErrors,
//   searchFoods
// );

// router.get(
//   '/restaurants/:restaurantId/categories',
//   validateObjectId,
//   getFoodCategories
// );

// router.get(
//   '/foods/:id',
//   validateObjectId,
//   getFood
// );

// // Protected routes (require authentication)
// router.use(protect);

// // Restaurant owner and admin routes
// router.post(
//   '/restaurants/:restaurantId/foods',
//   authorize('admin', 'restaurant_owner'),
//   validateObjectId,
//   uploadMultiple,
//   processUploadedFiles,
//   createFoodValidation,
//   handleValidationErrors,
//   createFood
// );

// router.put(
//   '/foods/:id',
//   authorize('admin', 'restaurant_owner'),
//   validateObjectId,
//   uploadMultiple,
//   processUploadedFiles,
//   createFoodValidation,
//   handleValidationErrors,
//   updateFood
// );

// router.patch(
//   '/foods/:id/availability',
//   authorize('admin', 'restaurant_owner'),
//   validateObjectId,
//   [
//     body('isAvailable')
//       .isBoolean()
//       .withMessage('isAvailable must be a boolean value')
//   ],
//   handleValidationErrors,
//   updateAvailability
// );

// router.delete(
//   '/foods/:id',
//   authorize('admin', 'restaurant_owner'),
//   validateObjectId,
//   deleteFood
// );

// module.exports = router;


// const express = require('express');
// const {
//   getFoods,
//   getFood,
//   createFood,
//   updateFood,
//   deleteFood,
//   getPopularFoods,
//   searchFoods,
//   getFoodCategories,
//   updateAvailability
// } = require('../controllers/foodController');
// const { protect, authorize } = require('../middleware/auth');
// const { body, query } = require('express-validator');

// const router = express.Router();

// // Validation rules
// const createFoodValidation = [
//   body('name')
//     .trim()
//     .isLength({ min: 2, max: 100 })
//     .withMessage('Food name must be between 2 and 100 characters'),
  
//   body('description')
//     .trim()
//     .isLength({ min: 10, max: 500 })
//     .withMessage('Description must be between 10 and 500 characters'),
  
//   body('category')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Category must be between 2 and 50 characters'),
  
//   body('price')
//     .isFloat({ min: 0 })
//     .withMessage('Price must be a positive number'),
  
//   body('discountPrice')
//     .optional()
//     .isFloat({ min: 0 })
//     .withMessage('Discount price must be a positive number'),
  
//   body('isVeg')
//     .isBoolean()
//     .withMessage('isVeg must be a boolean value')
// ];

// // Public routes
// router.get('/restaurants/:restaurantId/foods', getFoods);
// router.get('/foods/popular', getPopularFoods);
// router.get('/foods/search', searchFoods);
// router.get('/restaurants/:restaurantId/categories', getFoodCategories);
// router.get('/foods/:id', getFood);

// // Protected routes
// router.use(protect);

// // Restaurant owner and admin routes
// router.post(
//   '/restaurants/:restaurantId/foods',
//   authorize('admin', 'restaurant_owner'),
//   createFoodValidation,
//   createFood
// );

// router.put(
//   '/foods/:id',
//   authorize('admin', 'restaurant_owner'),
//   createFoodValidation,
//   updateFood
// );

// router.patch(
//   '/foods/:id/availability',
//   authorize('admin', 'restaurant_owner'),
//   [
//     body('isAvailable')
//       .isBoolean()
//       .withMessage('isAvailable must be a boolean value')
//   ],
//   updateAvailability
// );

// router.delete(
//   '/foods/:id',
//   authorize('admin', 'restaurant_owner'),
//   deleteFood
// );

// module.exports = router;



const express = require('express');
const {
  getFoods,
  getFood,
  createFood,
  updateFood,
  deleteFood,
  getPopularFoods,
  searchFoods,
  getFoodCategories,
  updateAvailability
} = require('../controllers/foodController');
const { protect, authorize } = require('../middleware/auth');
const { body, query } = require('express-validator');

const router = express.Router();

// Validation rules
const createFoodValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Food name must be between 2 and 100 characters'),
  
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  
  body('category')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Category must be between 2 and 50 characters'),
  
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  
  body('discountPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount price must be a positive number'),
  
  body('isVeg')
    .isBoolean()
    .withMessage('isVeg must be a boolean value')
];

// Public routes
router.get('/restaurants/:restaurantId/foods', getFoods);
router.get('/foods/popular', getPopularFoods);
router.get('/foods/search', searchFoods);
router.get('/restaurants/:restaurantId/categories', getFoodCategories);
router.get('/foods/:id', getFood);

// Protected routes
router.use(protect);

// Restaurant owner and admin routes
router.post(
  '/restaurants/:restaurantId/foods',
  authorize('admin', 'restaurant_owner'),
  createFoodValidation,
  createFood
);

router.put(
  '/foods/:id',
  authorize('admin', 'restaurant_owner'),
  createFoodValidation,
  updateFood
);

router.patch(
  '/foods/:id/availability',
  authorize('admin', 'restaurant_owner'),
  [
    body('isAvailable')
      .isBoolean()
      .withMessage('isAvailable must be a boolean value')
  ],
  updateAvailability
);

router.delete(
  '/foods/:id',
  authorize('admin', 'restaurant_owner'),
  deleteFood
);

module.exports = router;