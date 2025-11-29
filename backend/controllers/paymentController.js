// const Order = require('../models/Order');
// const { validationResult } = require('express-validator');
// const Razorpay = require('razorpay');

// // Initialize Razorpay
// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// });

// // @desc    Create Razorpay order
// // @route   POST /api/payments/create-order
// // @access  Private
// exports.createRazorpayOrder = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const { orderId, amount, currency = 'INR' } = req.body;

//     // Verify the order exists and belongs to user
//     const order = await Order.findOne({ 
//       _id: orderId, 
//       user: req.user.id 
//     });

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Create Razorpay order
//     const razorpayOrder = await razorpay.orders.create({
//       amount: Math.round(amount * 100), // Razorpay expects amount in paise
//       currency: currency,
//       receipt: `receipt_${orderId}`,
//       notes: {
//         orderId: orderId,
//         userId: req.user.id
//       }
//     });

//     // Update order with payment details
//     order.paymentDetails = {
//       transactionId: razorpayOrder.id,
//       paymentGateway: 'razorpay'
//     };
//     await order.save();

//     res.status(200).json({
//       success: true,
//       data: {
//         razorpayOrder,
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Create Razorpay order error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error creating payment order'
//     });
//   }
// };

// // @desc    Verify Razorpay payment
// // @route   POST /api/payments/verify-razorpay
// // @access  Private
// exports.verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       orderId
//     } = req.body;

//     // Verify the signature
//     const crypto = require('crypto');
//     const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
//     hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
//     const generatedSignature = hmac.digest('hex');

//     if (generatedSignature !== razorpay_signature) {
//       return res.status(400).json({
//         success: false,
//         message: 'Payment verification failed'
//       });
//     }

//     // Update order payment status
//     const order = await Order.findOne({ 
//       _id: orderId, 
//       user: req.user.id 
//     });

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     order.paymentStatus = 'completed';
//     order.paymentDetails = {
//       ...order.paymentDetails,
//       transactionId: razorpay_payment_id,
//       paymentDate: new Date()
//     };

//     // Update order status to confirmed
//     if (order.orderStatus === 'placed') {
//       order.orderStatus = 'confirmed';
//       order.statusHistory.push({
//         status: 'confirmed',
//         notes: 'Payment received, order confirmed'
//       });
//     }

//     await order.save();

//     res.status(200).json({
//       success: true,
//       message: 'Payment verified successfully',
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Verify Razorpay payment error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error verifying payment'
//     });
//   }
// };

// // @desc    Process COD payment
// // @route   POST /api/payments/cod
// // @access  Private
// exports.processCODPayment = async (req, res) => {
//   try {
//     const { orderId } = req.body;

//     const order = await Order.findOne({ 
//       _id: orderId, 
//       user: req.user.id 
//     });

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     if (order.paymentMethod !== 'cod') {
//       return res.status(400).json({
//         success: false,
//         message: 'Order is not COD payment method'
//       });
//     }

//     // For COD, we just confirm the order
//     order.paymentStatus = 'pending'; // Will be completed on delivery
//     order.orderStatus = 'confirmed';
//     order.statusHistory.push({
//       status: 'confirmed',
//       notes: 'COD order confirmed'
//     });

//     await order.save();

//     res.status(200).json({
//       success: true,
//       message: 'COD order confirmed successfully',
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Process COD payment error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error processing COD payment'
//     });
//   }
// };

// // @desc    Get payment methods
// // @route   GET /api/payments/methods
// // @access  Public
// exports.getPaymentMethods = async (req, res) => {
//   try {
//     const paymentMethods = [
//       {
//         id: 'cod',
//         name: 'Cash on Delivery',
//         description: 'Pay when you receive your order',
//         icon: '💵',
//         available: true
//       },
//       {
//         id: 'upi',
//         name: 'UPI',
//         description: 'Pay using UPI apps like Google Pay, PhonePe',
//         icon: '📱',
//         available: true
//       },
//       {
//         id: 'card',
//         name: 'Credit/Debit Card',
//         description: 'Pay with your Visa, MasterCard, or RuPay card',
//         icon: '💳',
//         available: true
//       },
//       {
//         id: 'netbanking',
//         name: 'Net Banking',
//         description: 'Internet banking from all major banks',
//         icon: '🏦',
//         available: true
//       },
//       {
//         id: 'wallet',
//         name: 'Wallet',
//         description: 'Paytm, PhonePe, Amazon Pay, and more',
//         icon: '💰',
//         available: true
//       }
//     ];

//     res.status(200).json({
//       success: true,
//       data: {
//         paymentMethods
//       }
//     });
//   } catch (error) {
//     console.error('Get payment methods error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching payment methods'
//     });
//   }
// };

// // @desc    Process payment webhook
// // @route   POST /api/payments/webhook/razorpay
// // @access  Public (Razorpay calls this)
// exports.razorpayWebhook = async (req, res) => {
//   try {
//     const webhookSignature = req.headers['x-razorpay-signature'];
//     const webhookBody = JSON.stringify(req.body);

//     // Verify webhook signature
//     const crypto = require('crypto');
//     const expectedSignature = crypto
//       .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
//       .update(webhookBody)
//       .digest('hex');

//     if (webhookSignature !== expectedSignature) {
//       console.error('Invalid webhook signature');
//       return res.status(400).json({ status: 'error' });
//     }

//     const event = req.body.event;
//     const payment = req.body.payload.payment.entity;

//     // Handle different payment events
//     switch (event) {
//       case 'payment.captured':
//         await handleSuccessfulPayment(payment);
//         break;
//       case 'payment.failed':
//         await handleFailedPayment(payment);
//         break;
//       case 'payment.refunded':
//         await handleRefund(payment);
//         break;
//       default:
//         console.log(`Unhandled webhook event: ${event}`);
//     }

//     res.status(200).json({ status: 'ok' });
//   } catch (error) {
//     console.error('Razorpay webhook error:', error);
//     res.status(500).json({ status: 'error' });
//   }
// };

// // Helper function to handle successful payment
// async function handleSuccessfulPayment(payment) {
//   try {
//     const order = await Order.findOne({
//       'paymentDetails.transactionId': payment.order_id
//     });

//     if (order) {
//       order.paymentStatus = 'completed';
//       order.paymentDetails.paymentDate = new Date();
      
//       if (order.orderStatus === 'placed') {
//         order.orderStatus = 'confirmed';
//         order.statusHistory.push({
//           status: 'confirmed',
//           notes: 'Payment received via webhook'
//         });
//       }

//       await order.save();
//       console.log(`Payment captured for order: ${order.orderId}`);
//     }
//   } catch (error) {
//     console.error('Error handling successful payment:', error);
//   }
// }

// // Helper function to handle failed payment
// async function handleFailedPayment(payment) {
//   try {
//     const order = await Order.findOne({
//       'paymentDetails.transactionId': payment.order_id
//     });

//     if (order) {
//       order.paymentStatus = 'failed';
//       await order.save();
//       console.log(`Payment failed for order: ${order.orderId}`);
//     }
//   } catch (error) {
//     console.error('Error handling failed payment:', error);
//   }
// }

// // Helper function to handle refund
// async function handleRefund(payment) {
//   try {
//     const order = await Order.findOne({
//       'paymentDetails.transactionId': payment.order_id
//     });

//     if (order) {
//       order.paymentStatus = 'refunded';
//       order.paymentDetails.refundId = payment.id;
//       order.paymentDetails.refundDate = new Date();
//       await order.save();
//       console.log(`Payment refunded for order: ${order.orderId}`);
//     }
//   } catch (error) {
//     console.error('Error handling refund:', error);
//   }
// }

// // @desc    Get payment status
// // @route   GET /api/payments/status/:orderId
// // @access  Private
// exports.getPaymentStatus = async (req, res) => {
//   try {
//     const order = await Order.findOne({
//       _id: req.params.orderId,
//       user: req.user.id
//     });

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         paymentStatus: order.paymentStatus,
//         paymentMethod: order.paymentMethod,
//         paymentDetails: order.paymentDetails,
//         orderStatus: order.orderStatus
//       }
//     });
//   } catch (error) {
//     console.error('Get payment status error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching payment status'
//     });
//   }
// };

// // @desc    Initiate refund
// // @route   POST /api/payments/refund
// // @access  Private (Admin, Restaurant Owner)
// exports.initiateRefund = async (req, res) => {
//   try {
//     const { orderId, amount, reason } = req.body;

//     const order = await Order.findById(orderId)
//       .populate('restaurant', 'owner');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check authorization
//     const isAuthorized = 
//       req.user.role === 'admin' || 
//       (req.user.role === 'restaurant_owner' && 
//        order.restaurant.owner.toString() === req.user.id);

//     if (!isAuthorized) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to initiate refund'
//       });
//     }

//     if (order.paymentStatus !== 'completed') {
//       return res.status(400).json({
//         success: false,
//         message: 'Cannot refund unpaid order'
//       });
//     }

//     // Initiate refund through Razorpay
//     const refund = await razorpay.payments.refund(
//       order.paymentDetails.transactionId,
//       {
//         amount: Math.round((amount || order.finalAmount) * 100),
//         notes: {
//           reason: reason,
//           initiatedBy: req.user.id
//         }
//       }
//     );

//     // Update order status
//     order.paymentStatus = 'refunded';
//     order.paymentDetails.refundId = refund.id;
//     order.paymentDetails.refundDate = new Date();
//     await order.save();

//     res.status(200).json({
//       success: true,
//       message: 'Refund initiated successfully',
//       data: {
//         refund,
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Initiate refund error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error initiating refund'
//     });
//   }
// };