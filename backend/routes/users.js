// const express = require('express');
// const {
//   getProfile,
//   updateProfile,
//   updateAvatar,
//   addAddress,
//   updateAddress,
//   deleteAddress,
//   setDefaultAddress,
//   getUserStatistics,
//   getUserFavorites,
//   toggleFavorite,
//   updatePreferences,
//   deleteAccount,
//   getOrdersSummary
// } = require('../controllers/userController');
// const { protect } = require('../middleware/auth');
// const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
// const { uploadSingle, processUploadedFiles } = require('../middleware/upload');
// const { body, param, query } = require('express-validator');
// const User = require('../models/User');
// const Order = require('../models/Order');
    

// const router = express.Router();

// // Validation rules
// const updateProfileValidation = [
//   body('name')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Name must be between 2 and 50 characters'),
  
//   body('phone')
//     .optional()
//     .matches(/^[6-9]\d{9}$/)
//     .withMessage('Please enter a valid phone number'),
  
//   body('preferences.notifications')
//     .optional()
//     .isBoolean()
//     .withMessage('Notifications preference must be a boolean'),
  
//   body('preferences.newsletter')
//     .optional()
//     .isBoolean()
//     .withMessage('Newsletter preference must be a boolean')
// ];

// const addressValidation = [
//   body('label')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Label must be between 2 and 50 characters'),
  
//   body('street')
//     .trim()
//     .isLength({ min: 10, max: 200 })
//     .withMessage('Street address must be between 10 and 200 characters'),
  
//   body('landmark')
//     .optional()
//     .trim()
//     .isLength({ max: 100 })
//     .withMessage('Landmark cannot exceed 100 characters'),
  
//   body('city')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('City must be between 2 and 50 characters'),
  
//   body('state')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('State must be between 2 and 50 characters'),
  
//   body('pincode')
//     .matches(/^\d{6}$/)
//     .withMessage('Please enter a valid pincode'),
  
//   body('type')
//     .isIn(['home', 'work', 'other'])
//     .withMessage('Address type must be home, work, or other'),
  
//   body('isDefault')
//     .optional()
//     .isBoolean()
//     .withMessage('isDefault must be a boolean')
// ];

// const updateAddressValidation = [
//   body('label')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Label must be between 2 and 50 characters'),
  
//   body('street')
//     .optional()
//     .trim()
//     .isLength({ min: 10, max: 200 })
//     .withMessage('Street address must be between 10 and 200 characters'),
  
//   body('landmark')
//     .optional()
//     .trim()
//     .isLength({ max: 100 })
//     .withMessage('Landmark cannot exceed 100 characters'),
  
//   body('city')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('City must be between 2 and 50 characters'),
  
//   body('state')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('State must be between 2 and 50 characters'),
  
//   body('pincode')
//     .optional()
//     .matches(/^\d{6}$/)
//     .withMessage('Please enter a valid pincode'),
  
//   body('type')
//     .optional()
//     .isIn(['home', 'work', 'other'])
//     .withMessage('Address type must be home, work, or other'),
  
//   body('isDefault')
//     .optional()
//     .isBoolean()
//     .withMessage('isDefault must be a boolean')
// ];

// const preferencesValidation = [
//   body('notifications')
//     .optional()
//     .isBoolean()
//     .withMessage('Notifications must be a boolean'),
  
//   body('newsletter')
//     .optional()
//     .isBoolean()
//     .withMessage('Newsletter must be a boolean'),
  
//   body('dietaryPreferences')
//     .optional()
//     .isArray()
//     .withMessage('Dietary preferences must be an array'),
  
//   body('cuisinePreferences')
//     .optional()
//     .isArray()
//     .withMessage('Cuisine preferences must be an array'),
  
//   body('spiceLevel')
//     .optional()
//     .isIn(['mild', 'medium', 'hot'])
//     .withMessage('Spice level must be mild, medium, or hot')
// ];

// const queryValidation = [
//   query('days')
//     .optional()
//     .isInt({ min: 1, max: 365 })
//     .withMessage('Days must be between 1 and 365'),
  
//   query('page')
//     .optional()
//     .isInt({ min: 1 })
//     .withMessage('Page must be a positive integer'),
  
//   query('limit')
//     .optional()
//     .isInt({ min: 1, max: 50 })
//     .withMessage('Limit must be between 1 and 50')
// ];

// // All routes require authentication
// router.use(protect);

// // Profile routes
// router.get('/profile', getProfile);

// router.put(
//   '/profile',
//   updateProfileValidation,
//   handleValidationErrors,
//   updateProfile
// );

// router.put(
//   '/avatar',
//   uploadSingle,
//   processUploadedFiles,
//   updateAvatar
// );

// // Address routes
// router.get('/addresses', (req, res) => {
//   // This would typically be handled by a separate controller method
//   // For now, we'll return the user's addresses from profile
//   res.status(200).json({
//     success: true,
//     message: 'Use GET /profile to get addresses'
//   });
// });

// router.post(
//   '/addresses',
//   addressValidation,
//   handleValidationErrors,
//   addAddress
// );

// router.put(
//   '/addresses/:addressId',
//   validateObjectId,
//   updateAddressValidation,
//   handleValidationErrors,
//   updateAddress
// );

// router.delete(
//   '/addresses/:addressId',
//   validateObjectId,
//   deleteAddress
// );

// router.patch(
//   '/addresses/:addressId/default',
//   validateObjectId,
//   setDefaultAddress
// );

// // Favorites routes
// router.get(
//   '/favorites',
//   getUserFavorites
// );

// router.post(
//   '/favorites/:restaurantId',
//   validateObjectId,
//   toggleFavorite
// );

// // Preferences routes
// router.put(
//   '/preferences',
//   preferencesValidation,
//   handleValidationErrors,
//   updatePreferences
// );

// // Statistics and analytics
// router.get(
//   '/statistics',
//   getUserStatistics
// );

// router.get(
//   '/orders/summary',
//   queryValidation,
//   handleValidationErrors,
//   getOrdersSummary
// );

// // Account management
// router.delete('/account', deleteAccount);

// // Additional user routes

// // @desc    Get user activity feed
// // @route   GET /api/users/activity
// // @access  Private
// router.get(
//   '/activity',
//   queryValidation,
//   handleValidationErrors,
//   async (req, res) => {
//     try {
     
//       const { page = 1, limit = 10 } = req.query;
      
//       const orders = await Order.find({ user: req.user.id })
//         .populate('restaurant', 'name images')
//         .sort({ createdAt: -1 })
//         .limit(limit * 1)
//         .skip((page - 1) * limit)
//         .select('orderId finalAmount orderStatus restaurant createdAt');
      
//       const activity = orders.map(order => ({
//         type: 'order',
//         action: `Order from ${order.restaurant.name}`,
//         details: `Status: ${order.orderStatus} • Amount: ₹${order.finalAmount}`,
//         orderId: order.orderId,
//         timestamp: order.createdAt
//       }));
      
//       res.status(200).json({
//         success: true,
//         data: {
//           activity,
//           pagination: {
//             page: parseInt(page),
//             limit: parseInt(limit),
//             total: activity.length
//           }
//         }
//       });
//     } catch (error) {
//       console.error('Get user activity error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error fetching user activity'
//       });
//     }
//   }
// );

// // @desc    Check if restaurant is favorited
// // @route   GET /api/users/favorites/:restaurantId/check
// // @access  Private
// router.get(
//   '/favorites/:restaurantId/check',
//   validateObjectId,
//   async (req, res) => {
//     try {
  
      
//       const user = await User.findById(req.user.id);
//       const isFavorited = user.favorites.includes(req.params.restaurantId);
      
//       res.status(200).json({
//         success: true,
//         data: {
//           isFavorited
//         }
//       });
//     } catch (error) {
//       console.error('Check favorite error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error checking favorite status'
//       });
//     }
//   }
// );

// // @desc    Get user loyalty points
// // @route   GET /api/users/loyalty
// // @access  Private
// router.get('/loyalty', async (req, res) => {
//   try {
  
    
//     // Calculate loyalty points (example: 1 point per ₹100 spent)
//     const orders = await Order.find({ 
//       user: req.user.id,
//       orderStatus: 'delivered'
//     });
    
//     const totalSpent = orders.reduce((sum, order) => sum + order.finalAmount, 0);
//     const points = Math.floor(totalSpent / 100);
//     const nextReward = 100 - (totalSpent % 100);
    
//     res.status(200).json({
//       success: true,
//       data: {
//         points,
//         totalSpent,
//         nextReward,
//         level: points < 100 ? 'Bronze' : points < 500 ? 'Silver' : points < 1000 ? 'Gold' : 'Platinum',
//         benefits: getLoyaltyBenefits(points)
//       }
//     });
//   } catch (error) {
//     console.error('Get loyalty points error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching loyalty points'
//     });
//   }
// });

// // Helper function for loyalty benefits
// function getLoyaltyBenefits(points) {
//   if (points < 100) {
//     return ['Free delivery on orders above ₹300'];
//   } else if (points < 500) {
//     return ['Free delivery on all orders', 'Priority support'];
//   } else if (points < 1000) {
//     return ['Free delivery on all orders', 'Priority support', 'Exclusive offers'];
//   } else {
//     return ['Free delivery on all orders', 'Priority support', 'Exclusive offers', 'Early access to new features'];
//   }
// }

// // @desc    Update user notification preferences
// // @route   PATCH /api/users/notifications
// // @access  Private
// router.patch(
//   '/notifications',
//   [
//     body('emailNotifications')
//       .optional()
//       .isBoolean()
//       .withMessage('Email notifications must be a boolean'),
    
//     body('smsNotifications')
//       .optional()
//       .isBoolean()
//       .withMessage('SMS notifications must be a boolean'),
    
//     body('pushNotifications')
//       .optional()
//       .isBoolean()
//       .withMessage('Push notifications must be a boolean'),
    
//     body('orderUpdates')
//       .optional()
//       .isBoolean()
//       .withMessage('Order updates must be a boolean'),
    
//     body('promotionalEmails')
//       .optional()
//       .isBoolean()
//       .withMessage('Promotional emails must be a boolean')
//   ],
//   handleValidationErrors,
//   async (req, res) => {
//     try {
      
      
//       const user = await User.findById(req.user.id);
//       user.preferences.notifications = {
//         ...user.preferences.notifications,
//         ...req.body
//       };
      
//       await user.save();
      
//       res.status(200).json({
//         success: true,
//         data: {
//           notifications: user.preferences.notifications
//         }
//       });
//     } catch (error) {
//       console.error('Update notification preferences error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error updating notification preferences'
//       });
//     }
//   }
// );

// module.exports = router;


const express = require('express');
const {
  getProfile,
  updateProfile,
  updateAvatar,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getUserStatistics,
  getUserFavorites,
  toggleFavorite,
  updatePreferences,
  deleteAccount,
  getOrdersSummary,
  removeAvatar
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
const { uploadSingle, processUploadedFiles } = require('../middleware/upload');
const { body, param, query } = require('express-validator');
const User = require('../models/User');
const Order = require('../models/Order');

const router = express.Router();

// Validation rules
const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('phone')
    .optional()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Please enter a valid phone number'),
  
  body('preferences.notifications')
    .optional()
    .isBoolean()
    .withMessage('Notifications preference must be a boolean'),
  
  body('preferences.newsletter')
    .optional()
    .isBoolean()
    .withMessage('Newsletter preference must be a boolean')
];

const addressValidation = [
  body('label')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Label must be between 2 and 50 characters'),
  
  body('street')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Street address must be between 10 and 200 characters'),
  
  body('landmark')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Landmark cannot exceed 100 characters'),
  
  body('city')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('City must be between 2 and 50 characters'),
  
  body('state')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('State must be between 2 and 50 characters'),
  
  body('pincode')
    .matches(/^\d{6}$/)
    .withMessage('Please enter a valid pincode'),
  
  body('type')
    .isIn(['home', 'work', 'other'])
    .withMessage('Address type must be home, work, or other'),
  
  body('isDefault')
    .optional()
    .isBoolean()
    .withMessage('isDefault must be a boolean')
];

const updateAddressValidation = [
  body('label')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Label must be between 2 and 50 characters'),
  
  body('street')
    .optional()
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Street address must be between 10 and 200 characters'),
  
  body('landmark')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Landmark cannot exceed 100 characters'),
  
  body('city')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('City must be between 2 and 50 characters'),
  
  body('state')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('State must be between 2 and 50 characters'),
  
  body('pincode')
    .optional()
    .matches(/^\d{6}$/)
    .withMessage('Please enter a valid pincode'),
  
  body('type')
    .optional()
    .isIn(['home', 'work', 'other'])
    .withMessage('Address type must be home, work, or other'),
  
  body('isDefault')
    .optional()
    .isBoolean()
    .withMessage('isDefault must be a boolean')
];

const preferencesValidation = [
  body('notifications')
    .optional()
    .isBoolean()
    .withMessage('Notifications must be a boolean'),
  
  body('newsletter')
    .optional()
    .isBoolean()
    .withMessage('Newsletter must be a boolean'),
  
  body('dietaryPreferences')
    .optional()
    .isArray()
    .withMessage('Dietary preferences must be an array'),
  
  body('cuisinePreferences')
    .optional()
    .isArray()
    .withMessage('Cuisine preferences must be an array'),
  
  body('spiceLevel')
    .optional()
    .isIn(['mild', 'medium', 'hot'])
    .withMessage('Spice level must be mild, medium, or hot')
];

const queryValidation = [
  query('days')
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage('Days must be between 1 and 365'),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50')
];

// All routes require authentication
router.use(protect);

// Profile routes
router.get('/profile', getProfile);

router.put(
  '/profile',
  updateProfileValidation,
  handleValidationErrors,
  updateProfile
);

router.put(
  '/avatar',
  uploadSingle,
  processUploadedFiles,
  updateAvatar
);

// Remove avatar route
router.delete('/avatar', removeAvatar);

// Address routes
router.get('/addresses', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Use GET /profile to get addresses'
  });
});

router.post(
  '/addresses',
  addressValidation,
  handleValidationErrors,
  addAddress
);

router.put(
  '/addresses/:addressId',
  validateObjectId,
  updateAddressValidation,
  handleValidationErrors,
  updateAddress
);

router.delete(
  '/addresses/:addressId',
  validateObjectId,
  deleteAddress
);

router.patch(
  '/addresses/:addressId/default',
  validateObjectId,
  setDefaultAddress
);

// Favorites routes
router.get('/favorites', getUserFavorites);

router.post(
  '/favorites/:restaurantId',
  validateObjectId,
  toggleFavorite
);

// Preferences routes
router.put(
  '/preferences',
  preferencesValidation,
  handleValidationErrors,
  updatePreferences
);

// Statistics and analytics
router.get('/statistics', getUserStatistics);

router.get(
  '/orders/summary',
  queryValidation,
  handleValidationErrors,
  getOrdersSummary
);

// Account management
router.delete('/account', deleteAccount);

// Additional user routes

// @desc    Get user activity feed
// @route   GET /api/users/activity
// @access  Private
router.get(
  '/activity',
  queryValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query;
      
      const orders = await Order.find({ user: req.user.id })
        .populate('restaurant', 'name images')
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .select('orderId finalAmount orderStatus restaurant createdAt');
      
      const activity = orders.map(order => ({
        type: 'order',
        action: `Order from ${order.restaurant.name}`,
        details: `Status: ${order.orderStatus} • Amount: ₹${order.finalAmount}`,
        orderId: order.orderId,
        timestamp: order.createdAt
      }));
      
      res.status(200).json({
        success: true,
        data: {
          activity,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: activity.length
          }
        }
      });
    } catch (error) {
      console.error('Get user activity error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching user activity'
      });
    }
  }
);

// @desc    Check if restaurant is favorited
// @route   GET /api/users/favorites/:restaurantId/check
// @access  Private
router.get(
  '/favorites/:restaurantId/check',
  validateObjectId,
  async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      const isFavorited = user.favorites.includes(req.params.restaurantId);
      
      res.status(200).json({
        success: true,
        data: {
          isFavorited
        }
      });
    } catch (error) {
      console.error('Check favorite error:', error);
      res.status(500).json({
        success: false,
        message: 'Error checking favorite status'
      });
    }
  }
);

// @desc    Get user loyalty points
// @route   GET /api/users/loyalty
// @access  Private
router.get('/loyalty', async (req, res) => {
  try {
    // Calculate loyalty points (example: 1 point per ₹100 spent)
    const orders = await Order.find({ 
      user: req.user.id,
      orderStatus: 'delivered'
    });
    
    const totalSpent = orders.reduce((sum, order) => sum + order.finalAmount, 0);
    const points = Math.floor(totalSpent / 100);
    const nextReward = 100 - (totalSpent % 100);
    
    res.status(200).json({
      success: true,
      data: {
        points,
        totalSpent,
        nextReward,
        level: points < 100 ? 'Bronze' : points < 500 ? 'Silver' : points < 1000 ? 'Gold' : 'Platinum',
        benefits: getLoyaltyBenefits(points)
      }
    });
  } catch (error) {
    console.error('Get loyalty points error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching loyalty points'
    });
  }
});

// Helper function for loyalty benefits
function getLoyaltyBenefits(points) {
  if (points < 100) {
    return ['Free delivery on orders above ₹300'];
  } else if (points < 500) {
    return ['Free delivery on all orders', 'Priority support'];
  } else if (points < 1000) {
    return ['Free delivery on all orders', 'Priority support', 'Exclusive offers'];
  } else {
    return ['Free delivery on all orders', 'Priority support', 'Exclusive offers', 'Early access to new features'];
  }
}

// @desc    Update user notification preferences
// @route   PATCH /api/users/notifications
// @access  Private
router.patch(
  '/notifications',
  [
    body('emailNotifications')
      .optional()
      .isBoolean()
      .withMessage('Email notifications must be a boolean'),
    
    body('smsNotifications')
      .optional()
      .isBoolean()
      .withMessage('SMS notifications must be a boolean'),
    
    body('pushNotifications')
      .optional()
      .isBoolean()
      .withMessage('Push notifications must be a boolean'),
    
    body('orderUpdates')
      .optional()
      .isBoolean()
      .withMessage('Order updates must be a boolean'),
    
    body('promotionalEmails')
      .optional()
      .isBoolean()
      .withMessage('Promotional emails must be a boolean')
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      user.preferences.notifications = {
        ...user.preferences.notifications,
        ...req.body
      };
      
      await user.save();
      
      res.status(200).json({
        success: true,
        data: {
          notifications: user.preferences.notifications
        }
      });
    } catch (error) {
      console.error('Update notification preferences error:', error);
      res.status(500).json({
        success: false,
        message: 'Error updating notification preferences'
      });
    }
  }
);

module.exports = router;