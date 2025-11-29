const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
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
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  comment: {
    type: String,
    required: true,
    maxlength: [500, 'Comment cannot be more than 500 characters']
  },
  foodQuality: {
    type: Number,
    min: [1, 'Food quality rating must be at least 1'],
    max: [5, 'Food quality rating cannot be more than 5']
  },
  deliveryService: {
    type: Number,
    min: [1, 'Delivery service rating must be at least 1'],
    max: [5, 'Delivery service rating cannot be more than 5']
  },
  packaging: {
    type: Number,
    min: [1, 'Packaging rating must be at least 1'],
    max: [5, 'Packaging rating cannot be more than 5']
  },
  images: [{
    public_id: String,
    url: String
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  dislikes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  replies: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    comment: {
      type: String,
      required: true,
      maxlength: [300, 'Reply cannot be more than 300 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
reviewSchema.index({ restaurant: 1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ order: 1 });
reviewSchema.index({ rating: -1 });
reviewSchema.index({ createdAt: -1 });
reviewSchema.index({ restaurant: 1, rating: -1 });

// Compound index to ensure one review per order
reviewSchema.index({ order: 1 }, { unique: true });

// Pre-save middleware to calculate average ratings
reviewSchema.pre('save', function(next) {
  // Calculate overall rating if sub-ratings are provided
  if (this.foodQuality && this.deliveryService && this.packaging) {
    this.rating = (this.foodQuality + this.deliveryService + this.packaging) / 3;
  }
  next();
});

// Post-save middleware to update restaurant rating
reviewSchema.post('save', async function() {
  const Restaurant = mongoose.model('Restaurant');
  const Review = mongoose.model('Review');
  
  // Calculate average rating for the restaurant
  const stats = await Review.aggregate([
    {
      $match: { 
        restaurant: this.restaurant,
        isActive: true 
      }
    },
    {
      $group: {
        _id: '$restaurant',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);
  
  if (stats.length > 0) {
    await Restaurant.findByIdAndUpdate(this.restaurant, {
      rating: Math.round(stats[0].averageRating * 10) / 10,
      totalRatings: stats[0].totalReviews
    });
  }
});

// Instance method to like review
reviewSchema.methods.like = function(userId) {
  // Remove from dislikes if present
  const dislikeIndex = this.dislikes.indexOf(userId);
  if (dislikeIndex > -1) {
    this.dislikes.splice(dislikeIndex, 1);
  }
  
  // Add to likes if not already present
  if (!this.likes.includes(userId)) {
    this.likes.push(userId);
  }
  
  return this.save();
};

// Instance method to dislike review
reviewSchema.methods.dislike = function(userId) {
  // Remove from likes if present
  const likeIndex = this.likes.indexOf(userId);
  if (likeIndex > -1) {
    this.likes.splice(likeIndex, 1);
  }
  
  // Add to dislikes if not already present
  if (!this.dislikes.includes(userId)) {
    this.dislikes.push(userId);
  }
  
  return this.save();
};

// Instance method to add reply
reviewSchema.methods.addReply = function(userId, comment) {
  this.replies.push({
    user: userId,
    comment: comment,
    createdAt: new Date()
  });
  return this.save();
};

// Static method to get restaurant reviews with user info
reviewSchema.statics.getRestaurantReviews = function(restaurantId, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  
  return this.find({ 
    restaurant: restaurantId,
    isActive: true 
  })
    .populate('user', 'name avatar')
    .populate('replies.user', 'name avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

// Static method to get user reviews
reviewSchema.statics.getUserReviews = function(userId, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  
  return this.find({ user: userId })
    .populate('restaurant', 'name images')
    .populate('order', 'orderId')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

module.exports = mongoose.model('Review', reviewSchema);