const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
    maxlength: [100, 'Food name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Food description is required'],
    maxlength: [300, 'Description cannot be more than 300 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [1, 'Price must be at least 1'],
    max: [10000, 'Price cannot exceed 10000']
  },
  discountPrice: {
    type: Number,
    min: [1, 'Discount price must be at least 1'],
    max: [10000, 'Discount price cannot exceed 10000'],
    validate: {
      validator: function(value) {
        return !value || value < this.price;
      },
      message: 'Discount price must be less than regular price'
    }
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    maxlength: [50, 'Category cannot be more than 50 characters']
  },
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
  isVeg: {
    type: Boolean,
    default: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  ingredients: [{
    type: String,
    maxlength: [50, 'Ingredient name cannot be more than 50 characters']
  }],
  allergens: [{
    type: String,
    enum: [
      'Gluten', 'Dairy', 'Eggs', 'Soy', 'Nuts', 'Peanuts',
      'Shellfish', 'Fish', 'Sesame', 'Mustard', 'Celery',
      'Lupin', 'Molluscs', 'Sulphites'
    ]
  }],
  nutrition: {
    calories: {
      type: Number,
      min: [0, 'Calories cannot be negative']
    },
    protein: {
      type: Number,
      min: [0, 'Protein cannot be negative']
    },
    carbs: {
      type: Number,
      min: [0, 'Carbs cannot be negative']
    },
    fat: {
      type: Number,
      min: [0, 'Fat cannot be negative']
    },
    fiber: {
      type: Number,
      min: [0, 'Fiber cannot be negative']
    }
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  addons: [{
    name: {
      type: String,
      required: true,
      maxlength: [50, 'Addon name cannot be more than 50 characters']
    },
    price: {
      type: Number,
      required: true,
      min: [0, 'Addon price cannot be negative']
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  }],
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5'],
    set: val => Math.round(val * 10) / 10
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  totalOrders: {
    type: Number,
    default: 0
  },
  preparationTime: {
    type: Number,
    min: [1, 'Preparation time must be at least 1 minute'],
    max: [120, 'Preparation time cannot exceed 120 minutes'],
    default: 15
  },
  tags: [{
    type: String,
    enum: [
      'spicy', 'healthy', 'chef-special', 'best-seller', 'new',
      'low-calorie', 'high-protein', 'gluten-free', 'dairy-free',
      'organic', 'local', 'seasonal'
    ]
  }],
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes
foodSchema.index({ restaurant: 1 });
foodSchema.index({ category: 1 });
foodSchema.index({ isAvailable: 1 });
foodSchema.index({ rating: -1 });
foodSchema.index({ totalOrders: -1 });
foodSchema.index({ name: 'text', description: 'text' });

// Pre-save middleware to validate discount price
foodSchema.pre('save', function(next) {
  if (this.discountPrice && this.discountPrice >= this.price) {
    next(new Error('Discount price must be less than regular price'));
  }
  next();
});

// Instance method to check if food is on sale
foodSchema.methods.isOnSale = function() {
  return !!this.discountPrice && this.discountPrice < this.price;
};

// Instance method to get sale percentage
foodSchema.methods.getSalePercentage = function() {
  if (!this.isOnSale()) return 0;
  return Math.round(((this.price - this.discountPrice) / this.price) * 100);
};

// Instance method to get current price
foodSchema.methods.getCurrentPrice = function() {
  return this.discountPrice || this.price;
};

// Instance method to update rating
foodSchema.methods.updateRating = async function(newRating) {
  const totalScore = this.rating * this.totalRatings + newRating;
  this.totalRatings += 1;
  this.rating = totalScore / this.totalRatings;
  return this.save();
};

// Instance method to increment order count
foodSchema.methods.incrementOrderCount = function() {
  this.totalOrders += 1;
  return this.save();
};

// Static method to find popular items
foodSchema.statics.findPopular = function(restaurantId = null, limit = 10) {
  const query = { isAvailable: true };
  if (restaurantId) {
    query.restaurant = restaurantId;
  }
  
  return this.find(query)
    .sort({ totalOrders: -1, rating: -1 })
    .limit(limit)
    .populate('restaurant', 'name images');
};

// Static method to find by category
foodSchema.statics.findByCategory = function(restaurantId, category) {
  return this.find({
    restaurant: restaurantId,
    category: category,
    isAvailable: true
  }).sort({ order: 1, name: 1 });
};

// Virtual for formatted food info
foodSchema.virtual('formattedInfo').get(function() {
  return {
    id: this._id,
    name: this.name,
    description: this.description,
    price: this.price,
    discountPrice: this.discountPrice,
    category: this.category,
    images: this.images,
    isVeg: this.isVeg,
    isAvailable: this.isAvailable,
    ingredients: this.ingredients,
    allergens: this.allergens,
    nutrition: this.nutrition,
    addons: this.addons,
    rating: this.rating,
    totalRatings: this.totalRatings,
    totalOrders: this.totalOrders,
    preparationTime: this.preparationTime,
    tags: this.tags,
    isOnSale: this.isOnSale(),
    salePercentage: this.getSalePercentage(),
    currentPrice: this.getCurrentPrice()
  };
});

// Transform output
foodSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Food', foodSchema);