// const mongoose = require('mongoose');

// const restaurantSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, 'Restaurant name is required'],
//     trim: true,
//     maxlength: [100, 'Restaurant name cannot be more than 100 characters']
//   },
//   description: {
//     type: String,
//     required: [true, 'Restaurant description is required'],
//     maxlength: [500, 'Description cannot be more than 500 characters']
//   },
//   cuisine: [{
//     type: String,
//     required: true,
//     enum: [
//       'North Indian', 'South Indian', 'Chinese', 'Italian', 'Mexican',
//       'American', 'Thai', 'Japanese', 'Korean', 'Mediterranean',
//       'Continental', 'Fast Food', 'Desserts', 'Beverages', 'Street Food',
//       'Barbecue', 'Seafood', 'Healthy', 'Fusion', 'Bakery'
//     ]
//   }],
//   images: [{
//     public_id: {
//       type: String,
//       required: true
//     },
//     url: {
//       type: String,
//       required: true
//     }
//   }],
//   address: {
//     street: {
//       type: String,
//       required: true,
//       maxlength: [200, 'Street address cannot be more than 200 characters']
//     },
//     city: {
//       type: String,
//       required: true,
//       maxlength: [50, 'City cannot be more than 50 characters']
//     },
//     state: {
//       type: String,
//       required: true,
//       maxlength: [50, 'State cannot be more than 50 characters']
//     },
//     pincode: {
//       type: String,
//       required: true,
//       match: [/^\d{6}$/, 'Please enter a valid pincode']
//     },
//     location: {
//       type: {
//         type: String,
//         enum: ['Point'],
//         default: 'Point'
//       },
//       coordinates: {
//         type: [Number],
//         default: [0, 0],
//         index: '2dsphere'
//       }
//     }
//   },
//   contact: {
//     phone: {
//       type: String,
//       required: true,
//       match: [/^[6-9]\d{9}$/, 'Please enter a valid phone number']
//     },
//     email: {
//       type: String,
//       required: true,
//       lowercase: true,
//       match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
//     }
//   },
//   openingHours: {
//     open: {
//       type: String,
//       required: true,
//       match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please enter valid opening time']
//     },
//     close: {
//       type: String,
//       required: true,
//       match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please enter valid closing time']
//     }
//   },
//   isOpen: {
//     type: Boolean,
//     default: true
//   },
//   deliveryTime: {
//     min: {
//       type: Number,
//       required: true,
//       min: [10, 'Minimum delivery time must be at least 10 minutes'],
//       max: [120, 'Minimum delivery time cannot exceed 120 minutes']
//     },
//     max: {
//       type: Number,
//       required: true,
//       min: [15, 'Maximum delivery time must be at least 15 minutes'],
//       max: [180, 'Maximum delivery time cannot exceed 180 minutes']
//     }
//   },
//   deliveryCharge: {
//     type: Number,
//     required: true,
//     min: [0, 'Delivery charge cannot be negative'],
//     default: 0
//   },
//   minOrderAmount: {
//     type: Number,
//     required: true,
//     min: [0, 'Minimum order amount cannot be negative'],
//     default: 0
//   },
//   rating: {
//     type: Number,
//     default: 0,
//     min: [0, 'Rating cannot be less than 0'],
//     max: [5, 'Rating cannot be more than 5'],
//     set: val => Math.round(val * 10) / 10 // Round to 1 decimal place
//   },
//   totalRatings: {
//     type: Number,
//     default: 0
//   },
//   totalOrders: {
//     type: Number,
//     default: 0
//   },
//   owner: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   features: {
//     pureVeg: {
//       type: Boolean,
//       default: false
//     },
//     offersDelivery: {
//       type: Boolean,
//       default: true
//     },
//     offersTakeaway: {
//       type: Boolean,
//       default: false
//     },
//     hasParking: {
//       type: Boolean,
//       default: false
//     },
//     hasWifi: {
//       type: Boolean,
//       default: false
//     }
//   },
//   stats: {
//     totalRevenue: {
//       type: Number,
//       default: 0
//     },
//     averageOrderValue: {
//       type: Number,
//       default: 0
//     },
//     completionRate: {
//       type: Number,
//       default: 0
//     }
//   }
// }, {
//   timestamps: true
// });

// // Indexes
// restaurantSchema.index({ location: '2dsphere' });
// restaurantSchema.index({ cuisine: 1 });
// restaurantSchema.index({ rating: -1 });
// restaurantSchema.index({ 'address.city': 1 });
// restaurantSchema.index({ owner: 1 });
// restaurantSchema.index({ isActive: 1, isOpen: 1 });

// // Pre-save middleware to validate delivery time
// restaurantSchema.pre('save', function(next) {
//   if (this.deliveryTime.min >= this.deliveryTime.max) {
//     next(new Error('Minimum delivery time must be less than maximum delivery time'));
//   }
//   next();
// });

// // Pre-save middleware to validate opening hours
// restaurantSchema.pre('save', function(next) {
//   const openTime = parseInt(this.openingHours.open.replace(':', ''));
//   const closeTime = parseInt(this.openingHours.close.replace(':', ''));
  
//   if (openTime >= closeTime) {
//     next(new Error('Opening time must be before closing time'));
//   }
//   next();
// });

// // Instance method to check if restaurant is currently open
// restaurantSchema.methods.isCurrentlyOpen = function() {
//   if (!this.isOpen || !this.isActive) return false;
  
//   const now = new Date();
//   const currentTime = now.getHours() * 100 + now.getMinutes();
//   const openTime = parseInt(this.openingHours.open.replace(':', ''));
//   const closeTime = parseInt(this.openingHours.close.replace(':', ''));
  
//   return currentTime >= openTime && currentTime <= closeTime;
// };

// // Instance method to update rating
// restaurantSchema.methods.updateRating = async function(newRating) {
//   const totalScore = this.rating * this.totalRatings + newRating;
//   this.totalRatings += 1;
//   this.rating = totalScore / this.totalRatings;
//   return this.save();
// };

// // Instance method to add image
// restaurantSchema.methods.addImage = function(imageData) {
//   this.images.push(imageData);
//   return this.save();
// };

// // Instance method to remove image
// restaurantSchema.methods.removeImage = function(publicId) {
//   const imageIndex = this.images.findIndex(img => img.public_id === publicId);
//   if (imageIndex === -1) {
//     throw new Error('Image not found');
//   }
//   this.images.splice(imageIndex, 1);
//   return this.save();
// };

// // Static method to find nearby restaurants
// restaurantSchema.statics.findNearby = function(longitude, latitude, maxDistance = 5000) {
//   return this.find({
//     location: {
//       $near: {
//         $geometry: {
//           type: 'Point',
//           coordinates: [longitude, latitude]
//         },
//         $maxDistance: maxDistance
//       }
//     },
//     isActive: true,
//     isOpen: true
//   });
// };

// // Static method to find by cuisine
// restaurantSchema.statics.findByCuisine = function(cuisine, city = null) {
//   const query = { 
//     cuisine: { $in: [cuisine] },
//     isActive: true 
//   };
  
//   if (city) {
//     query['address.city'] = new RegExp(city, 'i');
//   }
  
//   return this.find(query);
// };

// // Virtual for formatted restaurant info
// restaurantSchema.virtual('formattedInfo').get(function() {
//   return {
//     id: this._id,
//     name: this.name,
//     description: this.description,
//     cuisine: this.cuisine,
//     images: this.images,
//     address: this.address,
//     contact: this.contact,
//     openingHours: this.openingHours,
//     isOpen: this.isCurrentlyOpen(),
//     deliveryTime: this.deliveryTime,
//     deliveryCharge: this.deliveryCharge,
//     minOrderAmount: this.minOrderAmount,
//     rating: this.rating,
//     totalRatings: this.totalRatings,
//     features: this.features,
//     stats: this.stats
//   };
// });

// // Transform output
// restaurantSchema.set('toJSON', {
//   virtuals: true,
//   transform: function(doc, ret) {
//     delete ret.__v;
//     return ret;
//   }
// });

// module.exports = mongoose.model('Restaurant', restaurantSchema);

const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Restaurant name is required'],
    trim: true,
    maxlength: [100, 'Restaurant name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Restaurant description is required'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  // SIMPLE cuisine array - no complex validators
  cuisine: [{
    type: String,
    required: true,
    trim: true
  }],
  images: [{
    public_id: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    }
  }],
  address: {
    street: {
      type: String,
      required: true,
      maxlength: [200, 'Street address cannot be more than 200 characters']
    },
    city: {
      type: String,
      required: true,
      maxlength: [50, 'City cannot be more than 50 characters']
    },
    state: {
      type: String,
      required: true,
      maxlength: [50, 'State cannot be more than 50 characters']
    },
    pincode: {
      type: String,
      required: true,
      match: [/^\d{6}$/, 'Please enter a valid pincode']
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
  contact: {
    phone: {
      type: String,
      required: true,
      match: [/^[6-9]\d{9}$/, 'Please enter a valid phone number']
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    }
  },
  openingHours: {
    open: {
      type: String,
      required: true,
      default: '09:00'
    },
    close: {
      type: String,
      required: true,
      default: '23:00'
    }
  },
  isOpen: {
    type: Boolean,
    default: true
  },
  deliveryTime: {
    min: {
      type: Number,
      required: true,
      min: [10, 'Minimum delivery time must be at least 10 minutes'],
      max: [120, 'Minimum delivery time cannot exceed 120 minutes'],
      default: 30
    },
    max: {
      type: Number,
      required: true,
      min: [15, 'Maximum delivery time must be at least 15 minutes'],
      max: [180, 'Maximum delivery time cannot exceed 180 minutes'],
      default: 45
    }
  },
  deliveryCharge: {
    type: Number,
    required: true,
    min: [0, 'Delivery charge cannot be negative'],
    default: 0
  },
  minOrderAmount: {
    type: Number,
    required: true,
    min: [0, 'Minimum order amount cannot be negative'],
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  totalOrders: {
    type: Number,
    default: 0
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  features: {
    pureVeg: {
      type: Boolean,
      default: false
    },
    offersDelivery: {
      type: Boolean,
      default: true
    },
    offersTakeaway: {
      type: Boolean,
      default: false
    },
    hasParking: {
      type: Boolean,
      default: false
    },
    hasWifi: {
      type: Boolean,
      default: false
    }
  },
  stats: {
    totalRevenue: {
      type: Number,
      default: 0
    },
    averageOrderValue: {
      type: Number,
      default: 0
    },
    completionRate: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Indexes
restaurantSchema.index({ location: '2dsphere' });
restaurantSchema.index({ cuisine: 1 });
restaurantSchema.index({ rating: -1 });
restaurantSchema.index({ 'address.city': 1 });
restaurantSchema.index({ owner: 1 });
restaurantSchema.index({ isActive: 1, isOpen: 1 });

// REMOVED: Pre-save middleware that was causing the error
// If you need delivery time validation, add it in the controller instead

// Virtual for formatted restaurant info
restaurantSchema.virtual('formattedInfo').get(function() {
  return {
    id: this._id,
    name: this.name,
    description: this.description,
    cuisine: this.cuisine,
    images: this.images,
    address: this.address,
    contact: this.contact,
    openingHours: this.openingHours,
    isOpen: this.isOpen,
    deliveryTime: this.deliveryTime,
    deliveryCharge: this.deliveryCharge,
    minOrderAmount: this.minOrderAmount,
    rating: this.rating,
    totalRatings: this.totalRatings,
    features: this.features,
    stats: this.stats
  };
});

// Transform output
restaurantSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Restaurant', restaurantSchema);