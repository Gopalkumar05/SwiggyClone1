const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    unique: true,
    trim: true,
    maxlength: [50, 'Category name cannot be more than 50 characters']
  },
  description: {
    type: String,
    maxlength: [200, 'Description cannot be more than 200 characters']
  },
  image: {
    public_id: String,
    url: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  foodCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes
categorySchema.index({ restaurant: 1 });
categorySchema.index({ isActive: 1 });
categorySchema.index({ order: 1 });

// Pre-save middleware to update food count
categorySchema.pre('save', async function(next) {
  if (this.isModified('name') || this.isNew) {
    const Food = mongoose.model('Food');
    this.foodCount = await Food.countDocuments({ 
      category: this.name, 
      restaurant: this.restaurant,
      isAvailable: true 
    });
  }
  next();
});

// Static method to get categories with food count
categorySchema.statics.getCategoriesWithCount = function(restaurantId) {
  return this.aggregate([
    {
      $match: { 
        restaurant: mongoose.Types.ObjectId(restaurantId),
        isActive: true 
      }
    },
    {
      $lookup: {
        from: 'foods',
        let: { categoryName: '$name', restaurantId: '$restaurant' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ['$category', '$$categoryName'] },
                  { $eq: ['$restaurant', '$$restaurantId'] },
                  { $eq: ['$isAvailable', true] }
                ]
              }
            }
          }
        ],
        as: 'foods'
      }
    },
    {
      $addFields: {
        foodCount: { $size: '$foods' }
      }
    },
    {
      $project: {
        foods: 0
      }
    },
    {
      $sort: { order: 1, name: 1 }
    }
  ]);
};

module.exports = mongoose.model('Category', categorySchema);