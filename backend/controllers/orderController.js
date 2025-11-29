// const Order = require('../models/Order');
// const Restaurant = require('../models/Restaurant');
// const Food = require('../models/Food');
// const User = require('../models/User');
// const { validationResult } = require('express-validator');
// const emailService = require('../utils/emailService');
// const smsService = require('../utils/smsService');

// // @desc    Create new order
// // @route   POST /api/orders
// // @access  Private
// exports.createOrder = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const {
//       restaurant: restaurantId,
//       items,
//       deliveryAddress,
//       paymentMethod,
//       instructions,
//       coupon
//     } = req.body;

//     // Verify restaurant exists and is open
//     const restaurant = await Restaurant.findById(restaurantId);
//     if (!restaurant || !restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     if (!restaurant.isCurrentlyOpen()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Restaurant is currently closed'
//       });
//     }

//     // Verify all food items
//     const foodItems = [];
//     let totalAmount = 0;

//     for (const item of items) {
//       const food = await Food.findById(item.food);
      
//       if (!food || !food.isAvailable) {
//         return res.status(400).json({
//           success: false,
//           message: `Food item "${item.food}" is not available`
//         });
//       }

//       if (food.restaurant.toString() !== restaurantId) {
//         return res.status(400).json({
//           success: false,
//           message: 'All items must be from the same restaurant'
//         });
//       }

//       const itemPrice = food.getCurrentPrice();
//       const itemTotal = itemPrice * item.quantity;
      
//       // Add addons price
//       const addonsTotal = item.addons ? item.addons.reduce((sum, addon) => sum + addon.price, 0) : 0;
      
//       totalAmount += itemTotal + addonsTotal;

//       foodItems.push({
//         food: food._id,
//         quantity: item.quantity,
//         price: itemPrice,
//         addons: item.addons || [],
//         specialInstructions: item.specialInstructions
//       });
//     }

//     // Check minimum order amount
//     if (totalAmount < restaurant.minOrderAmount) {
//       return res.status(400).json({
//         success: false,
//         message: `Minimum order amount is ₹${restaurant.minOrderAmount}`
//       });
//     }

//     // Calculate delivery charge
//     const deliveryCharge = restaurant.deliveryCharge;

//     // Calculate tax (5% GST)
//     const taxAmount = totalAmount * 0.05;

//     // Apply coupon discount if provided
//     let discountAmount = 0;
//     if (coupon) {
//       // In a real app, you would validate the coupon here
//       discountAmount = coupon.discount || 0;
//     }

//     // Calculate final amount
//     const finalAmount = totalAmount + deliveryCharge + taxAmount - discountAmount;

//     // Estimate delivery time (restaurant prep time + delivery time)
//     const preparationTime = Math.max(...foodItems.map(item => 
//       item.food.preparationTime || 15
//     ));
//     const deliveryTime = restaurant.deliveryTime.max;
//     const estimatedDelivery = new Date(Date.now() + (preparationTime + deliveryTime) * 60000);

//     // Create order
//     const order = await Order.create({
//       user: req.user.id,
//       restaurant: restaurantId,
//       items: foodItems,
//       deliveryAddress: {
//         ...deliveryAddress,
//         location: {
//           type: 'Point',
//           coordinates: [0, 0] // In real app, geocode the address
//         }
//       },
//       totalAmount,
//       deliveryCharge,
//       taxAmount,
//       discountAmount,
//       finalAmount,
//       paymentMethod,
//       estimatedDelivery,
//       instructions,
//       coupon: coupon ? {
//         code: coupon.code,
//         discount: discountAmount,
//         type: coupon.type
//       } : undefined
//     });

//     // Populate order for response
//     await order.populate('restaurant', 'name contact');
//     await order.populate('items.food', 'name images');

//     // Send confirmation email
//     try {
//       await emailService.sendOrderConfirmation(
//         req.user.email,
//         req.user.name,
//         order
//       );
//     } catch (emailError) {
//       console.error('Order confirmation email failed:', emailError);
//     }

//     // Send SMS notification
//     try {
//       await smsService.sendOrderConfirmation(
//         req.user.phone,
//         order.orderId,
//         restaurant.name,
//         finalAmount
//       );
//     } catch (smsError) {
//       console.error('Order confirmation SMS failed:', smsError);
//     }

//     res.status(201).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Create order error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error creating order'
//     });
//   }
// };

// // @desc    Get all orders for user
// // @route   GET /api/orders
// // @access  Private
// exports.getOrders = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 10,
//       status,
//       sortBy = 'createdAt',
//       sortOrder = 'desc'
//     } = req.query;

//     // Build query
//     const query = { user: req.user.id };

//     if (status) {
//       query.orderStatus = status;
//     }

//     // Sort options
//     const sortOptions = {};
//     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

//     // Execute query with pagination
//     const skip = (page - 1) * limit;
    
//     const orders = await Order.find(query)
//       .populate('restaurant', 'name images')
//       .populate('items.food', 'name images price')
//       .sort(sortOptions)
//       .skip(skip)
//       .limit(parseInt(limit));

//     const total = await Order.countDocuments(query);

//     res.status(200).json({
//       success: true,
//       count: orders.length,
//       pagination: {
//         page: parseInt(page),
//         limit: parseInt(limit),
//         total,
//         pages: Math.ceil(total / limit)
//       },
//       data: {
//         orders: orders.map(order => order.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get orders error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching orders'
//     });
//   }
// };

// // @desc    Get single order
// // @route   GET /api/orders/:id
// // @access  Private
// exports.getOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id)
//       .populate('user', 'name email phone')
//       .populate('restaurant', 'name images contact address')
//       .populate('items.food', 'name images price description')
//       .populate('deliveryPerson', 'name phone');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user owns the order or is admin/restaurant owner
//     if (order.user._id.toString() !== req.user.id && 
//         req.user.role !== 'admin' && 
//         req.user.role !== 'restaurant_owner') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to access this order'
//       });
//     }

//     // If restaurant owner, check if order belongs to their restaurant
//     if (req.user.role === 'restaurant_owner') {
//       const restaurant = await Restaurant.findOne({ owner: req.user.id });
//       if (!restaurant || order.restaurant._id.toString() !== restaurant._id.toString()) {
//         return res.status(403).json({
//           success: false,
//           message: 'Not authorized to access this order'
//         });
//       }
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Get order error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching order'
//     });
//   }
// };

// // @desc    Get order by order ID
// // @route   GET /api/orders/order/:orderId
// // @access  Private
// exports.getOrderByOrderId = async (req, res) => {
//   try {
//     const order = await Order.findOne({ orderId: req.params.orderId })
//       .populate('user', 'name email phone')
//       .populate('restaurant', 'name images contact address')
//       .populate('items.food', 'name images price description')
//       .populate('deliveryPerson', 'name phone');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user owns the order or is admin/restaurant owner
//     if (order.user._id.toString() !== req.user.id && 
//         req.user.role !== 'admin' && 
//         req.user.role !== 'restaurant_owner') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to access this order'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Get order by order ID error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching order'
//     });
//   }
// };

// // @desc    Update order status
// // @route   PATCH /api/orders/:id/status
// // @access  Private (Restaurant Owner, Admin, Delivery Person)
// exports.updateOrderStatus = async (req, res) => {
//   try {
//     const { status, notes } = req.body;

//     const order = await Order.findById(req.params.id)
//       .populate('user', 'name email phone')
//       .populate('restaurant', 'name owner');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Authorization checks
//     let isAuthorized = false;

//     if (req.user.role === 'admin') {
//       isAuthorized = true;
//     } else if (req.user.role === 'restaurant_owner') {
//       isAuthorized = order.restaurant.owner.toString() === req.user.id;
//     } else if (req.user.role === 'delivery_person') {
//       isAuthorized = order.deliveryPerson && order.deliveryPerson.toString() === req.user.id;
//     }

//     if (!isAuthorized) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to update this order status'
//       });
//     }

//     // Update order status
//     await order.updateStatus(status, notes);

//     // Send status update notifications
//     try {
//       await emailService.sendOrderStatusUpdate(
//         order.user.email,
//         order.user.name,
//         order,
//         status
//       );
//     } catch (emailError) {
//       console.error('Status update email failed:', emailError);
//     }

//     try {
//       await smsService.sendOrderStatusUpdate(
//         order.user.phone,
//         order.orderId,
//         status
//       );
//     } catch (smsError) {
//       console.error('Status update SMS failed:', smsError);
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Update order status error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating order status'
//     });
//   }
// };

// // @desc    Cancel order
// // @route   POST /api/orders/:id/cancel
// // @access  Private
// exports.cancelOrder = async (req, res) => {
//   try {
//     const { reason, notes } = req.body;

//     const order = await Order.findById(req.params.id)
//       .populate('user', 'name email phone')
//       .populate('restaurant', 'name owner');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user can cancel the order
//     if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to cancel this order'
//       });
//     }

//     if (!order.canBeCancelled()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Order cannot be cancelled at this stage'
//       });
//     }

//     // Cancel order
//     const cancelledBy = req.user.role === 'admin' ? 'admin' : 'customer';
//     await order.cancel(reason, notes, cancelledBy);

//     // Send cancellation notifications
//     try {
//       await emailService.sendOrderCancellation(
//         order.user.email,
//         order.user.name,
//         order,
//         reason
//       );
//     } catch (emailError) {
//       console.error('Cancellation email failed:', emailError);
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Cancel order error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error cancelling order'
//     });
//   }
// };

// // @desc    Rate order
// // @route   POST /api/orders/:id/rate
// // @access  Private
// exports.rateOrder = async (req, res) => {
//   try {
//     const { foodRating, deliveryRating, comment } = req.body;

//     const order = await Order.findById(req.params.id);

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user owns the order
//     if (order.user.toString() !== req.user.id) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to rate this order'
//       });
//     }

//     // Check if order is delivered
//     if (order.orderStatus !== 'delivered') {
//       return res.status(400).json({
//         success: false,
//         message: 'Can only rate delivered orders'
//       });
//     }

//     // Check if already rated
//     if (order.rating && order.rating.ratedAt) {
//       return res.status(400).json({
//         success: false,
//         message: 'Order has already been rated'
//       });
//     }

//     await order.rate(foodRating, deliveryRating, comment);

//     res.status(200).json({
//       success: true,
//       data: {
//         order: order.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Rate order error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error rating order'
//     });
//   }
// };

// // @desc    Track order
// // @route   GET /api/orders/:id/track
// // @access  Private
// exports.trackOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id)
//       .populate('restaurant', 'name address contact')
//       .populate('deliveryPerson', 'name phone');

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user owns the order or is admin/restaurant owner/delivery person
//     if (order.user.toString() !== req.user.id && 
//         req.user.role !== 'admin' && 
//         req.user.role !== 'restaurant_owner' &&
//         req.user.role !== 'delivery_person') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to track this order'
//       });
//     }

//     const trackingInfo = {
//       orderId: order.orderId,
//       status: order.orderStatus,
//       statusHistory: order.statusHistory,
//       estimatedDelivery: order.estimatedDelivery,
//       actualDelivery: order.actualDelivery,
//       restaurant: order.restaurant,
//       deliveryPerson: order.deliveryPerson,
//       canBeCancelled: order.canBeCancelled()
//     };

//     res.status(200).json({
//       success: true,
//       data: {
//         tracking: trackingInfo
//       }
//     });
//   } catch (error) {
//     console.error('Track order error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error tracking order'
//     });
//   }
// };

// // @desc    Get order history
// // @route   GET /api/orders/history
// // @access  Private
// exports.getOrderHistory = async (req, res) => {
//   try {
//     const { days = 30 } = req.query;

//     const startDate = new Date();
//     startDate.setDate(startDate.getDate() - parseInt(days));

//     const orders = await Order.find({
//       user: req.user.id,
//       createdAt: { $gte: startDate }
//     })
//       .populate('restaurant', 'name images')
//       .sort({ createdAt: -1 });

//     // Calculate statistics
//     const totalOrders = orders.length;
//     const totalSpent = orders.reduce((sum, order) => sum + order.finalAmount, 0);
//     const deliveredOrders = orders.filter(order => order.orderStatus === 'delivered').length;

//     res.status(200).json({
//       success: true,
//       data: {
//         statistics: {
//           totalOrders,
//           totalSpent,
//           deliveredOrders,
//           averageOrderValue: totalOrders > 0 ? totalSpent / totalOrders : 0
//         },
//         orders: orders.map(order => order.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get order history error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching order history'
//     });
//   }
// };

// // @desc    Reorder
// // @route   POST /api/orders/:id/reorder
// // @access  Private
// exports.reorder = async (req, res) => {
//   try {
//     const originalOrder = await Order.findById(req.params.id);

//     if (!originalOrder) {
//       return res.status(404).json({
//         success: false,
//         message: 'Order not found'
//       });
//     }

//     // Check if user owns the order
//     if (originalOrder.user.toString() !== req.user.id) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to reorder this order'
//       });
//     }

//     // Create new order based on original order
//     const newOrderData = {
//       user: req.user.id,
//       restaurant: originalOrder.restaurant,
//       items: originalOrder.items,
//       deliveryAddress: originalOrder.deliveryAddress,
//       paymentMethod: originalOrder.paymentMethod,
//       instructions: originalOrder.instructions
//     };

//     // Use the create order logic
//     req.body = newOrderData;
//     return exports.createOrder(req, res);
//   } catch (error) {
//     console.error('Reorder error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error creating reorder'
//     });
//   }
// };


const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      restaurant: restaurantId,
      items,
      deliveryAddress,
      paymentMethod,
      instructions,
      coupon
    } = req.body;

    // Verify restaurant exists and is open
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant || !restaurant.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    if (!restaurant.isCurrentlyOpen()) {
      return res.status(400).json({
        success: false,
        message: 'Restaurant is currently closed'
      });
    }

    // Verify all food items
    const foodItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const food = await Food.findById(item.food);
      
      if (!food || !food.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `Food item "${item.food}" is not available`
        });
      }

      if (food.restaurant.toString() !== restaurantId) {
        return res.status(400).json({
          success: false,
          message: 'All items must be from the same restaurant'
        });
      }

      const itemPrice = food.getCurrentPrice();
      const itemTotal = itemPrice * item.quantity;
      
      // Add addons price
      const addonsTotal = item.addons ? item.addons.reduce((sum, addon) => sum + addon.price, 0) : 0;
      
      totalAmount += itemTotal + addonsTotal;

      foodItems.push({
        food: food._id,
        quantity: item.quantity,
        price: itemPrice,
        addons: item.addons || [],
        specialInstructions: item.specialInstructions
      });
    }

    // Check minimum order amount
    if (totalAmount < restaurant.minOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount is ₹${restaurant.minOrderAmount}`
      });
    }

    // Calculate delivery charge
    const deliveryCharge = restaurant.deliveryCharge;

    // Calculate tax (5% GST)
    const taxAmount = totalAmount * 0.05;

    // Apply coupon discount if provided
    let discountAmount = 0;
    if (coupon) {
      // In a real app, you would validate the coupon here
      discountAmount = coupon.discount || 0;
    }

    // Calculate final amount
    const finalAmount = totalAmount + deliveryCharge + taxAmount - discountAmount;

    // Estimate delivery time (restaurant prep time + delivery time)
    const preparationTime = Math.max(...foodItems.map(item => 
      item.food.preparationTime || 15
    ));
    const deliveryTime = restaurant.deliveryTime.max;
    const estimatedDelivery = new Date(Date.now() + (preparationTime + deliveryTime) * 60000);

    // Create order
    const order = await Order.create({
      user: req.user.id,
      restaurant: restaurantId,
      items: foodItems,
      deliveryAddress: {
        ...deliveryAddress,
        location: {
          type: 'Point',
          coordinates: [0, 0] // In real app, geocode the address
        }
      },
      totalAmount,
      deliveryCharge,
      taxAmount,
      discountAmount,
      finalAmount,
      paymentMethod,
      estimatedDelivery,
      instructions,
      coupon: coupon ? {
        code: coupon.code,
        discount: discountAmount,
        type: coupon.type
      } : undefined
    });

    // Populate order for response
    await order.populate('restaurant', 'name contact');
    await order.populate('items.food', 'name images');

    // Increment order count for each food item
    for (const item of foodItems) {
      await Food.findByIdAndUpdate(item.food, {
        $inc: { totalOrders: 1 }
      });
    }

    res.status(201).json({
      success: true,
      data: {
        order: order.formattedInfo
      },
      message: 'Order created successfully'
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order'
    });
  }
};

// @desc    Get all orders for user
// @route   GET /api/orders
// @access  Private
exports.getOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    const query = { user: req.user.id };

    if (status) {
      query.orderStatus = status;
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .populate('restaurant', 'name images')
      .populate('items.food', 'name images price')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      data: {
        orders: orders.map(order => order.formattedInfo)
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders'
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('restaurant', 'name images contact address')
      .populate('items.food', 'name images price description')
      .populate('deliveryPerson', 'name phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin/restaurant owner
    if (order.user._id.toString() !== req.user.id && 
        req.user.role !== 'admin' && 
        req.user.role !== 'restaurant_owner') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order'
      });
    }

    // If restaurant owner, check if order belongs to their restaurant
    if (req.user.role === 'restaurant_owner') {
      const restaurant = await Restaurant.findOne({ owner: req.user.id });
      if (!restaurant || order.restaurant._id.toString() !== restaurant._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this order'
        });
      }
    }

    res.status(200).json({
      success: true,
      data: {
        order: order.formattedInfo
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching order'
    });
  }
};

// @desc    Get order by order ID
// @route   GET /api/orders/order/:orderId
// @access  Private
exports.getOrderByOrderId = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId })
      .populate('user', 'name email phone')
      .populate('restaurant', 'name images contact address')
      .populate('items.food', 'name images price description')
      .populate('deliveryPerson', 'name phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin/restaurant owner
    if (order.user._id.toString() !== req.user.id && 
        req.user.role !== 'admin' && 
        req.user.role !== 'restaurant_owner') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        order: order.formattedInfo
      }
    });
  } catch (error) {
    console.error('Get order by order ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order'
    });
  }
};

// @desc    Update order status
// @route   PATCH /api/orders/:id/status
// @access  Private (Restaurant Owner, Admin, Delivery Person)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('restaurant', 'name owner');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Authorization checks
    let isAuthorized = false;

    if (req.user.role === 'admin') {
      isAuthorized = true;
    } else if (req.user.role === 'restaurant_owner') {
      isAuthorized = order.restaurant.owner.toString() === req.user.id;
    } else if (req.user.role === 'delivery_person') {
      isAuthorized = order.deliveryPerson && order.deliveryPerson.toString() === req.user.id;
    }

    if (!isAuthorized) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order status'
      });
    }

    // Update order status
    await order.updateStatus(status, notes);

    res.status(200).json({
      success: true,
      data: {
        order: order.formattedInfo
      },
      message: `Order status updated to ${status}`
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order status'
    });
  }
};

// @desc    Cancel order
// @route   POST /api/orders/:id/cancel
// @access  Private
exports.cancelOrder = async (req, res) => {
  try {
    const { reason, notes } = req.body;

    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('restaurant', 'name owner');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user can cancel the order
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order'
      });
    }

    if (!order.canBeCancelled()) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled at this stage'
      });
    }

    // Cancel order
    const cancelledBy = req.user.role === 'admin' ? 'admin' : 'customer';
    await order.cancel(reason, notes, cancelledBy);

    res.status(200).json({
      success: true,
      data: {
        order: order.formattedInfo
      },
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling order'
    });
  }
};

// @desc    Rate order
// @route   POST /api/orders/:id/rate
// @access  Private
exports.rateOrder = async (req, res) => {
  try {
    const { foodRating, deliveryRating, comment } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to rate this order'
      });
    }

    // Check if order is delivered
    if (order.orderStatus !== 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Can only rate delivered orders'
      });
    }

    // Check if already rated
    if (order.rating && order.rating.ratedAt) {
      return res.status(400).json({
        success: false,
        message: 'Order has already been rated'
      });
    }

    await order.rate(foodRating, deliveryRating, comment);

    res.status(200).json({
      success: true,
      data: {
        order: order.formattedInfo
      },
      message: 'Order rated successfully'
    });
  } catch (error) {
    console.error('Rate order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error rating order'
    });
  }
};

// @desc    Track order
// @route   GET /api/orders/:id/track
// @access  Private
exports.trackOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('restaurant', 'name address contact')
      .populate('deliveryPerson', 'name phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin/restaurant owner/delivery person
    if (order.user.toString() !== req.user.id && 
        req.user.role !== 'admin' && 
        req.user.role !== 'restaurant_owner' &&
        req.user.role !== 'delivery_person') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to track this order'
      });
    }

    const trackingInfo = {
      orderId: order.orderId,
      status: order.orderStatus,
      statusHistory: order.statusHistory,
      estimatedDelivery: order.estimatedDelivery,
      actualDelivery: order.actualDelivery,
      restaurant: order.restaurant,
      deliveryPerson: order.deliveryPerson,
      canBeCancelled: order.canBeCancelled()
    };

    res.status(200).json({
      success: true,
      data: {
        tracking: trackingInfo
      }
    });
  } catch (error) {
    console.error('Track order error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error tracking order'
    });
  }
};

// @desc    Get order history
// @route   GET /api/orders/history
// @access  Private
exports.getOrderHistory = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const orders = await Order.find({
      user: req.user.id,
      createdAt: { $gte: startDate }
    })
      .populate('restaurant', 'name images')
      .sort({ createdAt: -1 });

    // Calculate statistics
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.finalAmount, 0);
    const deliveredOrders = orders.filter(order => order.orderStatus === 'delivered').length;

    res.status(200).json({
      success: true,
      data: {
        statistics: {
          totalOrders,
          totalSpent,
          deliveredOrders,
          averageOrderValue: totalOrders > 0 ? totalSpent / totalOrders : 0
        },
        orders: orders.map(order => order.formattedInfo)
      }
    });
  } catch (error) {
    console.error('Get order history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order history'
    });
  }
};

// @desc    Reorder
// @route   POST /api/orders/:id/reorder
// @access  Private
exports.reorder = async (req, res) => {
  try {
    const originalOrder = await Order.findById(req.params.id);

    if (!originalOrder) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (originalOrder.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to reorder this order'
      });
    }

    // Create new order based on original order
    const newOrderData = {
      user: req.user.id,
      restaurant: originalOrder.restaurant,
      items: originalOrder.items,
      deliveryAddress: originalOrder.deliveryAddress,
      paymentMethod: originalOrder.paymentMethod,
      instructions: originalOrder.instructions
    };

    // Use the create order logic
    req.body = newOrderData;
    return exports.createOrder(req, res);
  } catch (error) {
    console.error('Reorder error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating reorder'
    });
  }
};

// @desc    Get restaurant orders
// @route   GET /api/orders/restaurant/:restaurantId
// @access  Private (Restaurant Owner, Admin)
exports.getRestaurantOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      date
    } = req.query;

    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Check if user owns the restaurant or is admin
    if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access these orders'
      });
    }

    // Build query
    const query = { restaurant: req.params.restaurantId };

    if (status) {
      query.orderStatus = status;
    }

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      
      query.createdAt = {
        $gte: startDate,
        $lt: endDate
      };
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .populate('user', 'name phone')
      .populate('items.food', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      data: {
        orders: orders.map(order => order.formattedInfo)
      }
    });
  } catch (error) {
    console.error('Get restaurant orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurant orders'
    });
  }
};