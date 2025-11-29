const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  items: [{
    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Food',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
      max: [50, 'Quantity cannot exceed 50']
    },
    price: {
      type: Number,
      required: true,
      min: [0, 'Price cannot be negative']
    },
    addons: [{
      name: {
        type: String,
        required: true
      },
      price: {
        type: Number,
        required: true,
        min: [0, 'Addon price cannot be negative']
      }
    }],
    specialInstructions: {
      type: String,
      maxlength: [200, 'Special instructions cannot be more than 200 characters']
    }
  }],
  deliveryAddress: {
    type: {
      type: String,
      enum: ['home', 'work', 'other'],
      default: 'home'
    },
    address: {
      type: String,
      required: true
    },
    landmark: String,
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number],
        default: [0, 0]
      }
    }
  },
  totalAmount: {
    type: Number,
    required: true,
    min: [0, 'Total amount cannot be negative']
  },
  deliveryCharge: {
    type: Number,
    required: true,
    min: [0, 'Delivery charge cannot be negative'],
    default: 0
  },
  taxAmount: {
    type: Number,
    required: true,
    min: [0, 'Tax amount cannot be negative'],
    default: 0
  },
  discountAmount: {
    type: Number,
    required: true,
    min: [0, 'Discount amount cannot be negative'],
    default: 0
  },
  finalAmount: {
    type: Number,
    required: true,
    min: [0, 'Final amount cannot be negative']
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'card', 'upi', 'wallet', 'netbanking'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded', 'cancelled'],
    default: 'pending'
  },
  paymentDetails: {
    transactionId: String,
    paymentGateway: String,
    paymentDate: Date,
    refundId: String,
    refundDate: Date
  },
  orderStatus: {
    type: String,
    enum: [
      'placed', 'confirmed', 'preparing', 'ready', 
      'picked_up', 'on_the_way', 'delivered', 'cancelled'
    ],
    default: 'placed'
  },
  statusHistory: [{
    status: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    notes: String
  }],
  deliveryPerson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  estimatedDelivery: {
    type: Date,
    required: true
  },
  actualDelivery: Date,
  instructions: {
    type: String,
    maxlength: [200, 'Instructions cannot be more than 200 characters']
  },
  rating: {
    food: {
      type: Number,
      min: [1, 'Food rating must be at least 1'],
      max: [5, 'Food rating cannot be more than 5']
    },
    delivery: {
      type: Number,
      min: [1, 'Delivery rating must be at least 1'],
      max: [5, 'Delivery rating cannot be more than 5']
    },
    comment: {
      type: String,
      maxlength: [500, 'Comment cannot be more than 500 characters']
    },
    ratedAt: Date
  },
  cancellation: {
    reason: {
      type: String,
      enum: [
        'changed_mind', 'order_taking_too_long', 'restaurant_closed',
        'delivery_address_issue', 'payment_issue', 'item_unavailable',
        'other'
      ]
    },
    notes: String,
    cancelledBy: {
      type: String,
      enum: ['customer', 'restaurant', 'admin', 'system']
    },
    cancelledAt: Date
  },
  coupon: {
    code: String,
    discount: {
      type: Number,
      min: [0, 'Discount cannot be negative']
    },
    type: {
      type: String,
      enum: ['percentage', 'fixed']
    }
  }
}, {
  timestamps: true
});

// Indexes
orderSchema.index({ orderId: 1 });
orderSchema.index({ user: 1 });
orderSchema.index({ restaurant: 1 });
orderSchema.index({ deliveryPerson: 1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ 'deliveryAddress.location': '2dsphere' });

// Pre-save middleware to generate order ID and set status history
orderSchema.pre('save', function(next) {
  if (this.isNew) {
    // Generate order ID
    this.orderId = 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
    
    // Add initial status to history
    this.statusHistory.push({
      status: this.orderStatus,
      notes: 'Order placed successfully'
    });
  }
  
  // Update status history when status changes
  if (this.isModified('orderStatus') && !this.isNew) {
    this.statusHistory.push({
      status: this.orderStatus,
      notes: `Status updated to ${this.orderStatus}`
    });
  }
  
  next();
});

// Pre-save middleware to validate amounts
orderSchema.pre('save', function(next) {
  const calculatedFinal = this.totalAmount + this.deliveryCharge + this.taxAmount - this.discountAmount;
  
  if (Math.abs(calculatedFinal - this.finalAmount) > 0.01) {
    next(new Error('Final amount calculation mismatch'));
  }
  
  next();
});

// Instance method to calculate item total
orderSchema.methods.calculateItemTotal = function() {
  return this.items.reduce((total, item) => {
    const itemTotal = item.price * item.quantity;
    const addonsTotal = item.addons.reduce((sum, addon) => sum + addon.price, 0);
    return total + itemTotal + addonsTotal;
  }, 0);
};

// Instance method to update status
orderSchema.methods.updateStatus = function(newStatus, notes = '') {
  this.orderStatus = newStatus;
  this.statusHistory.push({
    status: newStatus,
    timestamp: new Date(),
    notes: notes
  });
  
  if (newStatus === 'delivered') {
    this.actualDelivery = new Date();
  }
  
  return this.save();
};

// Instance method to cancel order
orderSchema.methods.cancel = function(reason, notes = '', cancelledBy = 'customer') {
  this.orderStatus = 'cancelled';
  this.cancellation = {
    reason: reason,
    notes: notes,
    cancelledBy: cancelledBy,
    cancelledAt: new Date()
  };
  
  this.statusHistory.push({
    status: 'cancelled',
    timestamp: new Date(),
    notes: `Order cancelled by ${cancelledBy}: ${notes}`
  });
  
  return this.save();
};

// Instance method to rate order
orderSchema.methods.rate = function(foodRating, deliveryRating, comment = '') {
  this.rating = {
    food: foodRating,
    delivery: deliveryRating,
    comment: comment,
    ratedAt: new Date()
  };
  return this.save();
};

// Instance method to check if order can be cancelled
orderSchema.methods.canBeCancelled = function() {
  const nonCancellableStatuses = ['ready', 'picked_up', 'on_the_way', 'delivered'];
  return !nonCancellableStatuses.includes(this.orderStatus);
};

// Static method to find by date range
orderSchema.statics.findByDateRange = function(startDate, endDate, restaurantId = null) {
  const query = {
    createdAt: {
      $gte: startDate,
      $lte: endDate
    }
  };
  
  if (restaurantId) {
    query.restaurant = restaurantId;
  }
  
  return this.find(query);
};

// Static method to get order statistics
orderSchema.statics.getStatistics = function(restaurantId = null, period = 'day') {
  const periods = {
    day: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    week: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    month: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
  };
  
  const dateFilter = periods[period] || periods.day;
  const matchStage = { createdAt: dateFilter };
  
  if (restaurantId) {
    matchStage.restaurant = restaurantId;
  }
  
  return this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        completedOrders: {
          $sum: { $cond: [{ $eq: ['$orderStatus', 'delivered'] }, 1, 0] }
        },
        totalRevenue: { $sum: '$finalAmount' },
        averageOrderValue: { $avg: '$finalAmount' }
      }
    }
  ]);
};

// Virtual for formatted order info
orderSchema.virtual('formattedInfo').get(function() {
  return {
    id: this._id,
    orderId: this.orderId,
    user: this.user,
    restaurant: this.restaurant,
    items: this.items,
    deliveryAddress: this.deliveryAddress,
    totalAmount: this.totalAmount,
    deliveryCharge: this.deliveryCharge,
    taxAmount: this.taxAmount,
    discountAmount: this.discountAmount,
    finalAmount: this.finalAmount,
    paymentMethod: this.paymentMethod,
    paymentStatus: this.paymentStatus,
    orderStatus: this.orderStatus,
    statusHistory: this.statusHistory,
    deliveryPerson: this.deliveryPerson,
    estimatedDelivery: this.estimatedDelivery,
    actualDelivery: this.actualDelivery,
    instructions: this.instructions,
    rating: this.rating,
    cancellation: this.cancellation,
    coupon: this.coupon,
    createdAt: this.createdAt,
    canBeCancelled: this.canBeCancelled()
  };
});

// Transform output
orderSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Order', orderSchema);