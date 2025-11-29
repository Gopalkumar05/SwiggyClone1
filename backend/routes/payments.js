// const express = require('express');
// const {
//   createRazorpayOrder,
//   verifyRazorpayPayment,
//   processCODPayment,
//   getPaymentMethods,
//   razorpayWebhook,
//   getPaymentStatus,
//   initiateRefund
// } = require('../Controllers/paymentController');
// const { protect, authorize } = require('../middleware/auth');
// const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
// const { body, param } = require('express-validator');

// const router = express.Router();

// // Validation rules
// const createOrderValidation = [
//   body('orderId')
//     .isMongoId()
//     .withMessage('Valid order ID is required'),
  
//   body('amount')
//     .isFloat({ min: 1 })
//     .withMessage('Amount must be a positive number'),
  
//   body('currency')
//     .optional()
//     .isIn(['INR', 'USD', 'EUR'])
//     .withMessage('Currency must be INR, USD, or EUR')
// ];

// const verifyPaymentValidation = [
//   body('razorpay_order_id')
//     .notEmpty()
//     .withMessage('Razorpay order ID is required'),
  
//   body('razorpay_payment_id')
//     .notEmpty()
//     .withMessage('Razorpay payment ID is required'),
  
//   body('razorpay_signature')
//     .notEmpty()
//     .withMessage('Razorpay signature is required'),
  
//   body('orderId')
//     .isMongoId()
//     .withMessage('Valid order ID is required')
// ];

// const codPaymentValidation = [
//   body('orderId')
//     .isMongoId()
//     .withMessage('Valid order ID is required')
// ];

// const refundValidation = [
//   body('orderId')
//     .isMongoId()
//     .withMessage('Valid order ID is required'),
  
//   body('amount')
//     .optional()
//     .isFloat({ min: 1 })
//     .withMessage('Amount must be a positive number'),
  
//   body('reason')
//     .trim()
//     .isLength({ min: 5, max: 200 })
//     .withMessage('Reason must be between 5 and 200 characters')
// ];

// // Public routes
// router.get('/methods', getPaymentMethods);

// // Razorpay webhook (no authentication needed - Razorpay calls this)
// router.post('/webhook/razorpay', razorpayWebhook);

// // Protected routes (require authentication)
// router.use(protect);

// // Create Razorpay order
// router.post(
//   '/create-order',
//   createOrderValidation,
//   handleValidationErrors,
//   createRazorpayOrder
// );

// // Verify Razorpay payment
// router.post(
//   '/verify-razorpay',
//   verifyPaymentValidation,
//   handleValidationErrors,
//   verifyRazorpayPayment
// );

// // Process COD payment
// router.post(
//   '/cod',
//   codPaymentValidation,
//   handleValidationErrors,
//   processCODPayment
// );

// // Get payment status for an order
// router.get(
//   '/status/:orderId',
//   [
//     param('orderId')
//       .isMongoId()
//       .withMessage('Valid order ID is required')
//   ],
//   handleValidationErrors,
//   getPaymentStatus
// );

// // Initiate refund (Admin and Restaurant Owner only)
// router.post(
//   '/refund',
//   authorize('admin', 'restaurant_owner'),
//   refundValidation,
//   handleValidationErrors,
//   initiateRefund
// );

// // Additional payment routes

// // @desc    Get payment history for user
// // @route   GET /api/payments/history
// // @access  Private
// router.get(
//   '/history',
//   [
//     param('page')
//       .optional()
//       .isInt({ min: 1 })
//       .withMessage('Page must be a positive integer'),
    
//     param('limit')
//       .optional()
//       .isInt({ min: 1, max: 50 })
//       .withMessage('Limit must be between 1 and 50')
//   ],
//   handleValidationErrors,
//   async (req, res) => {
//     try {
//       const Order = require('../models/Order');
//       const { page = 1, limit = 10 } = req.query;
      
//       const orders = await Order.find({ 
//         user: req.user.id,
//         paymentStatus: { $in: ['completed', 'failed', 'refunded'] }
//       })
//         .select('orderId finalAmount paymentStatus paymentMethod paymentDetails createdAt')
//         .sort({ createdAt: -1 })
//         .limit(limit * 1)
//         .skip((page - 1) * limit);
      
//       const total = await Order.countDocuments({
//         user: req.user.id,
//         paymentStatus: { $in: ['completed', 'failed', 'refunded'] }
//       });
      
//       res.status(200).json({
//         success: true,
//         data: {
//           payments: orders,
//           pagination: {
//             page: parseInt(page),
//             limit: parseInt(limit),
//             total,
//             pages: Math.ceil(total / limit)
//           }
//         }
//       });
//     } catch (error) {
//       console.error('Get payment history error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error fetching payment history'
//       });
//     }
//   }
// );

// // @desc    Get transaction details
// // @route   GET /api/payments/transaction/:transactionId
// // @access  Private
// router.get(
//   '/transaction/:transactionId',
//   async (req, res) => {
//     try {
//       const Order = require('../models/Order');
      
//       const order = await Order.findOne({
//         'paymentDetails.transactionId': req.params.transactionId,
//         user: req.user.id
//       }).select('orderId finalAmount paymentStatus paymentMethod paymentDetails createdAt');
      
//       if (!order) {
//         return res.status(404).json({
//           success: false,
//           message: 'Transaction not found'
//         });
//       }
      
//       // If using Razorpay, you can fetch additional details from Razorpay API
//       let razorpayDetails = null;
//       if (order.paymentDetails.transactionId && process.env.RAZORPAY_KEY_ID) {
//         try {
//           const Razorpay = require('razorpay');
//           const razorpay = new Razorpay({
//             key_id: process.env.RAZORPAY_KEY_ID,
//             key_secret: process.env.RAZORPAY_KEY_SECRET
//           });
          
//           const payment = await razorpay.payments.fetch(order.paymentDetails.transactionId);
//           razorpayDetails = {
//             id: payment.id,
//             amount: payment.amount / 100, // Convert from paise to rupees
//             currency: payment.currency,
//             status: payment.status,
//             method: payment.method,
//             bank: payment.bank,
//             wallet: payment.wallet,
//             email: payment.email,
//             contact: payment.contact
//           };
//         } catch (razorpayError) {
//           console.error('Error fetching Razorpay details:', razorpayError);
//         }
//       }
      
//       res.status(200).json({
//         success: true,
//         data: {
//           order: order.formattedInfo,
//           razorpayDetails
//         }
//       });
//     } catch (error) {
//       console.error('Get transaction details error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error fetching transaction details'
//       });
//     }
//   }
// );

// // @desc    Check payment eligibility for order
// // @route   GET /api/payments/eligibility/:orderId
// // @access  Private
// router.get(
//   '/eligibility/:orderId',
//   [
//     param('orderId')
//       .isMongoId()
//       .withMessage('Valid order ID is required')
//   ],
//   handleValidationErrors,
//   async (req, res) => {
//     try {
//       const Order = require('../models/Order');
      
//       const order = await Order.findOne({
//         _id: req.params.orderId,
//         user: req.user.id
//       });
      
//       if (!order) {
//         return res.status(404).json({
//           success: false,
//           message: 'Order not found'
//         });
//       }
      
//       const eligibility = {
//         canPay: order.paymentStatus === 'pending' && order.orderStatus === 'placed',
//         paymentMethod: order.paymentMethod,
//         amount: order.finalAmount,
//         currency: 'INR',
//         allowedMethods: ['upi', 'card', 'netbanking', 'wallet'],
//         maxAmount: 100000, // ₹100,000
//         minAmount: 1
//       };
      
//       if (order.paymentMethod === 'cod') {
//         eligibility.allowedMethods = ['cod'];
//         eligibility.canPay = order.paymentStatus === 'pending' && order.orderStatus === 'placed';
//       }
      
//       res.status(200).json({
//         success: true,
//         data: {
//           eligibility
//         }
//       });
//     } catch (error) {
//       console.error('Check payment eligibility error:', error);
//       res.status(500).json({
//         success: false,
//         message: 'Error checking payment eligibility'
//       });
//     }
//   }
// );

// module.exports = router;