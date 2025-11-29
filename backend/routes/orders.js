const express = require('express');
const {
  createOrder,
  getOrders,
  getOrder,
  getOrderByOrderId,
  updateOrderStatus,
  cancelOrder,
  rateOrder,
  trackOrder,
  getOrderHistory,
  reorder
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
const { body, query } = require('express-validator');

const router = express.Router();

// Validation rules
const createOrderValidation = [
  body('restaurant')
    .isMongoId()
    .withMessage('Valid restaurant ID is required'),
  
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one item is required'),
  
  body('items.*.food')
    .isMongoId()
    .withMessage('Valid food ID is required'),
  
  body('items.*.quantity')
    .isInt({ min: 1, max: 20 })
    .withMessage('Quantity must be between 1 and 20'),
  
  body('deliveryAddress.street')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Street address must be between 10 and 200 characters'),
  
  body('deliveryAddress.city')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('City must be between 2 and 50 characters'),
  
  body('deliveryAddress.state')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('State must be between 2 and 50 characters'),
  
  body('deliveryAddress.pincode')
    .matches(/^\d{6}$/)
    .withMessage('Please enter a valid pincode'),
  
  body('paymentMethod')
    .isIn(['cash', 'card', 'upi', 'wallet'])
    .withMessage('Please select a valid payment method'),
  
  body('instructions')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Instructions cannot exceed 500 characters')
];

const updateStatusValidation = [
  body('status')
    .isIn(['confirmed', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled'])
    .withMessage('Please provide a valid status'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Notes cannot exceed 200 characters')
];

const cancelOrderValidation = [
  body('reason')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Reason must be between 5 and 200 characters'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Notes cannot exceed 200 characters')
];

const rateOrderValidation = [
  body('foodRating')
    .isFloat({ min: 1, max: 5 })
    .withMessage('Food rating must be between 1 and 5'),
  
  body('deliveryRating')
    .isFloat({ min: 1, max: 5 })
    .withMessage('Delivery rating must be between 1 and 5'),
  
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters')
];

const queryValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50'),
  
  query('status')
    .optional()
    .isIn(['pending', 'confirmed', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled'])
    .withMessage('Please provide a valid status'),
  
  query('sortBy')
    .optional()
    .isIn(['createdAt', 'updatedAt', 'finalAmount'])
    .withMessage('sortBy must be one of: createdAt, updatedAt, finalAmount'),
  
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('sortOrder must be asc or desc'),
  
  query('days')
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage('Days must be between 1 and 365')
];

// All routes are protected
router.use(protect);

// Order creation
router.post(
  '/',
  createOrderValidation,
  handleValidationErrors,
  createOrder
);

// Get orders with filtering and pagination
router.get(
  '/',
  queryValidation,
  handleValidationErrors,
  getOrders
);

// Get order history with statistics
router.get(
  '/history',
  queryValidation,
  handleValidationErrors,
  getOrderHistory
);

// Get order by MongoDB ID
router.get(
  '/:id',
  validateObjectId,
  getOrder
);

// Get order by order ID (custom order number)
router.get(
  '/order/:orderId',
  getOrderByOrderId
);

// Track order
router.get(
  '/:id/track',
  validateObjectId,
  trackOrder
);

// Update order status (Restaurant Owner, Admin, Delivery Person)
router.patch(
  '/:id/status',
  validateObjectId,
  authorize('admin', 'restaurant_owner', 'delivery_person'),
  updateStatusValidation,
  handleValidationErrors,
  updateOrderStatus
);

// Cancel order
router.post(
  '/:id/cancel',
  validateObjectId,
  cancelOrderValidation,
  handleValidationErrors,
  cancelOrder
);

// Rate order
router.post(
  '/:id/rate',
  validateObjectId,
  rateOrderValidation,
  handleValidationErrors,
  rateOrder
);

// Reorder
router.post(
  '/:id/reorder',
  validateObjectId,
  reorder
);

// Restaurant owner routes for their orders
router.get(
  '/restaurant/my-orders',
  authorize('restaurant_owner', 'admin'),
  queryValidation,
  handleValidationErrors,
  async (req, res) => {
    // This would be handled by a separate controller method
    // For now, we'll redirect to a restaurant-specific order endpoint
    res.status(200).json({
      success: true,
      message: 'Restaurant orders endpoint - implement specific controller'
    });
  }
);

// Delivery person routes for their assigned orders
router.get(
  '/delivery/my-orders',
  authorize('delivery_person', 'admin'),
  queryValidation,
  handleValidationErrors,
  async (req, res) => {
    // This would be handled by a separate controller method
    res.status(200).json({
      success: true,
      message: 'Delivery orders endpoint - implement specific controller'
    });
  }
);

module.exports = router;