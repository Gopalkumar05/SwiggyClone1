

const User = require('../models/User');
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const { validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

// Helper function to handle file uploads
const handleFileUpload = (file, uploadPath = 'avatars') => {
  if (!file) return null;

  const uploadDir = path.join(__dirname, '../uploads', uploadPath);
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const filename = `${uploadPath}_${Date.now()}_${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`;
  const filepath = path.join(uploadDir, filename);
  
  // Save file to disk
  fs.writeFileSync(filepath, file.buffer);
  
  return {
    filename: filename,
    path: `/uploads/${uploadPath}/${filename}`,
    originalName: file.originalname
  };
};

// Helper function to delete files
const deleteFiles = (filePaths) => {
  if (!Array.isArray(filePaths)) {
    filePaths = [filePaths];
  }
  
  filePaths.forEach(filePath => {
    if (filePath) {
      const fullPath = path.join(__dirname, '../uploads', filePath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    }
  });
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user profile'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const fieldsToUpdate = {
      name: req.body.name,
      phone: req.body.phone,
      preferences: req.body.preferences
    };

    // Remove undefined fields
    Object.keys(fieldsToUpdate).forEach(key => {
      if (fieldsToUpdate[key] === undefined) {
        delete fieldsToUpdate[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      fieldsToUpdate,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      },
      message: 'Profile updated successfully'
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user profile'
    });
  }
};

// @desc    Update user avatar
// @route   PUT /api/users/avatar
// @access  Private
exports.updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file'
      });
    }

    const user = await User.findById(req.user.id);

    // Delete old avatar from file system if exists
    if (user.avatar && user.avatar.path) {
      try {
        const oldFilePath = user.avatar.path.replace('/uploads/', '');
        deleteFiles(oldFilePath);
      } catch (error) {
        console.error('Error deleting old avatar:', error);
      }
    }

    // Upload new avatar
    const uploadedAvatar = handleFileUpload(req.file, 'avatars');

    user.avatar = uploadedAvatar;
    await user.save();

    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      },
      message: 'Avatar updated successfully'
    });
  } catch (error) {
    console.error('Update avatar error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating avatar'
    });
  }
};

// @desc    Add user address
// @route   POST /api/users/addresses
// @access  Private
exports.addAddress = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const user = await User.findById(req.user.id);
    await user.addAddress(req.body);

    res.status(201).json({
      success: true,
      data: {
        addresses: user.addresses
      },
      message: 'Address added successfully'
    });
  } catch (error) {
    console.error('Add address error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding address'
    });
  }
};

// @desc    Update user address
// @route   PUT /api/users/addresses/:addressId
// @access  Private
exports.updateAddress = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const user = await User.findById(req.user.id);
    const addressIndex = user.addresses.findIndex(
      addr => addr._id.toString() === req.params.addressId
    );

    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    // Update address
    user.addresses[addressIndex] = {
      ...user.addresses[addressIndex].toObject(),
      ...req.body,
      _id: user.addresses[addressIndex]._id
    };

    // If setting as default, update other addresses
    if (req.body.isDefault) {
      user.addresses.forEach((addr, index) => {
        if (index !== addressIndex) {
          addr.isDefault = false;
        }
      });
    }

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        addresses: user.addresses
      },
      message: 'Address updated successfully'
    });
  } catch (error) {
    console.error('Update address error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating address'
    });
  }
};

// @desc    Delete user address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
exports.deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    await user.removeAddress(req.params.addressId);

    res.status(200).json({
      success: true,
      data: {
        addresses: user.addresses
      },
      message: 'Address deleted successfully'
    });
  } catch (error) {
    console.error('Delete address error:', error);
    if (error.message === 'Address not found') {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error deleting address'
    });
  }
};

// @desc    Set default address
// @route   PATCH /api/users/addresses/:addressId/default
// @access  Private
exports.setDefaultAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    await user.setDefaultAddress(req.params.addressId);

    res.status(200).json({
      success: true,
      data: {
        addresses: user.addresses
      },
      message: 'Default address set successfully'
    });
  } catch (error) {
    console.error('Set default address error:', error);
    res.status(500).json({
      success: false,
      message: 'Error setting default address'
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/users/statistics
// @access  Private
exports.getUserStatistics = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get order statistics
    const totalOrders = await Order.countDocuments({ user: userId });
    const completedOrders = await Order.countDocuments({ 
      user: userId, 
      orderStatus: 'delivered' 
    });
    
    const totalSpentResult = await Order.aggregate([
      {
        $match: { user: userId }
      },
      {
        $group: {
          _id: null,
          totalSpent: { $sum: '$finalAmount' }
        }
      }
    ]);

    const totalSpent = totalSpentResult[0]?.totalSpent || 0;

    // Get favorite restaurants count
    const user = await User.findById(userId);
    const favoriteRestaurantsCount = user.favorites.length;

    // Get recent activity
    const recentOrders = await Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('restaurant', 'name images');

    res.status(200).json({
      success: true,
      data: {
        statistics: {
          totalOrders,
          totalSpent,
          completedOrders,
          favoriteRestaurantsCount,
          averageOrderValue: totalOrders > 0 ? 
            totalSpent / totalOrders : 0
        },
        recentActivity: recentOrders.map(order => ({
          type: 'order',
          action: `Order from ${order.restaurant.name}`,
          details: `₹${order.finalAmount}`,
          time: order.createdAt
        }))
      }
    });
  } catch (error) {
    console.error('Get user statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user statistics'
    });
  }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
exports.getUserFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');

    res.status(200).json({
      success: true,
      count: user.favorites.length,
      data: {
        restaurants: user.favorites.map(restaurant => restaurant.formattedInfo)
      }
    });
  } catch (error) {
    console.error('Get user favorites error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching favorite restaurants'
    });
  }
};

// @desc    Toggle restaurant favorite
// @route   POST /api/users/favorites/:restaurantId
// @access  Private
exports.toggleFavorite = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);

    if (!restaurant || !restaurant.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    const user = await User.findById(req.user.id);
    const isFavorited = user.favorites.includes(restaurant._id);

    if (isFavorited) {
      // Remove from favorites
      user.favorites = user.favorites.filter(
        favId => favId.toString() !== restaurant._id.toString()
      );
    } else {
      // Add to favorites
      user.favorites.push(restaurant._id);
    }

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        isFavorited: !isFavorited,
        favoritesCount: user.favorites.length
      },
      message: !isFavorited ? 'Restaurant added to favorites' : 'Restaurant removed from favorites'
    });
  } catch (error) {
    console.error('Toggle favorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Error toggling favorite'
    });
  }
};

// @desc    Update user preferences
// @route   PUT /api/users/preferences
// @access  Private
exports.updatePreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.preferences = {
      ...user.preferences,
      ...req.body
    };

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        preferences: user.preferences
      },
      message: 'Preferences updated successfully'
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating preferences'
    });
  }
};

// @desc    Delete user account
// @route   DELETE /api/users/account
// @access  Private
exports.deleteAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    // Delete avatar from file system if exists
    if (user.avatar && user.avatar.path) {
      try {
        const avatarPath = user.avatar.path.replace('/uploads/', '');
        deleteFiles(avatarPath);
      } catch (error) {
        console.error('Error deleting avatar:', error);
      }
    }

    // Soft delete by setting isActive to false
    user.isActive = false;
    await user.save();

    // Clear token cookie
    res.cookie('token', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true
    });

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting account'
    });
  }
};

// @desc    Get user orders summary
// @route   GET /api/users/orders/summary
// @access  Private
exports.getOrdersSummary = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const orders = await Order.find({
      user: req.user.id,
      createdAt: { $gte: startDate }
    }).populate('restaurant', 'name cuisine');

    // Group orders by status
    const ordersByStatus = orders.reduce((acc, order) => {
      const status = order.orderStatus;
      if (!acc[status]) {
        acc[status] = [];
      }
      acc[status].push(order);
      return acc;
    }, {});

    // Calculate spending by cuisine
    const spendingByCuisine = orders.reduce((acc, order) => {
      if (order.restaurant && order.restaurant.cuisine) {
        order.restaurant.cuisine.forEach(cuisine => {
          if (!acc[cuisine]) {
            acc[cuisine] = 0;
          }
          acc[cuisine] += order.finalAmount;
        });
      }
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalOrders: orders.length,
          ordersByStatus,
          spendingByCuisine,
          favoriteCuisine: Object.keys(spendingByCuisine).reduce((a, b) => 
            spendingByCuisine[a] > spendingByCuisine[b] ? a : b, ''
          ) || 'None'
        }
      }
    });
  } catch (error) {
    console.error('Get orders summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders summary'
    });
  }
};

// @desc    Remove user avatar
// @route   DELETE /api/users/avatar
// @access  Private
exports.removeAvatar = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user.avatar) {
      return res.status(400).json({
        success: false,
        message: 'No avatar to remove'
      });
    }

    // Delete avatar from file system
    if (user.avatar.path) {
      const avatarPath = user.avatar.path.replace('/uploads/', '');
      deleteFiles(avatarPath);
    }

    // Remove avatar from user
    user.avatar = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      },
      message: 'Avatar removed successfully'
    });
  } catch (error) {
    console.error('Remove avatar error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing avatar'
    });
  }
};

// In your userController.js, make sure you have:
exports.removeAvatar = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user.avatar) {
      return res.status(400).json({
        success: false,
        message: 'No avatar to remove'
      });
    }

    // Delete avatar from file system
    if (user.avatar.path) {
      const avatarPath = user.avatar.path.replace('/uploads/', '');
      deleteFiles(avatarPath);
    }

    // Remove avatar from user
    user.avatar = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      },
      message: 'Avatar removed successfully'
    });
  } catch (error) {
    console.error('Remove avatar error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing avatar'
    });
  }
};