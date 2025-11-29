

// const Food = require('../models/Food');
// const Restaurant = require('../models/Restaurant');
// const { validationResult } = require('express-validator');
// const fs = require('fs');
// const path = require('path');

// // Helper function to handle file uploads
// const handleFileUpload = (files, uploadPath = 'foods') => {
//   if (!files || files.length === 0) return [];

//   const uploadDir = path.join(__dirname, '../uploads', uploadPath);
  
//   // Create directory if it doesn't exist
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const uploadedImages = [];

//   files.forEach(file => {
//     const filename = `${uploadPath}_${Date.now()}_${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`;
//     const filepath = path.join(uploadDir, filename);
    
//     // Save file to disk
//     fs.writeFileSync(filepath, file.buffer);
    
//     uploadedImages.push({
//       filename: filename,
//       path: `/uploads/${uploadPath}/${filename}`,
//       originalName: file.originalname
//     });
//   });

//   return uploadedImages;
// };

// // Helper function to delete files
// const deleteFiles = (filePaths) => {
//   filePaths.forEach(filePath => {
//     const fullPath = path.join(__dirname, '../uploads', filePath);
//     if (fs.existsSync(fullPath)) {
//       fs.unlinkSync(fullPath);
//     }
//   });
// };

// // @desc    Get all food items for a restaurant
// // @route   GET /api/restaurants/:restaurantId/foods
// // @access  Public
// exports.getFoods = async (req, res) => {
//   try {
//     const { category, isAvailable = 'true', sortBy = 'order' } = req.query;

//     // Check if restaurant exists and is active
//     const restaurant = await Restaurant.findById(req.params.restaurantId);
//     if (!restaurant || !restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     // Build query
//     const query = { restaurant: req.params.restaurantId };
    
//     if (category && category !== 'all') {
//       query.category = category;
//     }
    
//     if (isAvailable !== 'all') {
//       query.isAvailable = isAvailable === 'true';
//     }

//     // Sort options
//     let sortOptions = {};
//     switch (sortBy) {
//       case 'name':
//         sortOptions = { name: 1 };
//         break;
//       case 'price':
//         sortOptions = { price: 1 };
//         break;
//       case 'rating':
//         sortOptions = { rating: -1 };
//         break;
//       case 'popular':
//         sortOptions = { totalOrders: -1 };
//         break;
//       default:
//         sortOptions = { order: 1, name: 1 };
//     }

//     const foods = await Food.find(query).sort(sortOptions);

//     res.status(200).json({
//       success: true,
//       count: foods.length,
//       data: {
//         foods: foods.map(food => food.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get foods error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching food items'
//     });
//   }
// };

// // @desc    Get single food item
// // @route   GET /api/foods/:id
// // @access  Public
// exports.getFood = async (req, res) => {
//   try {
//     const food = await Food.findById(req.params.id).populate('restaurant', 'name images address contact');

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         food: food.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Get food error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching food item'
//     });
//   }
// };

// // @desc    Create food item
// // @route   POST /api/restaurants/:restaurantId/foods
// // @access  Private (Restaurant Owner, Admin)
// exports.createFood = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     // Check if restaurant exists and user owns it
//     const restaurant = await Restaurant.findById(req.params.restaurantId);
//     if (!restaurant) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     // Check ownership (unless admin)
//     if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to add food items to this restaurant'
//       });
//     }

//     // Parse JSON fields from form data
//     const foodData = {
//       ...req.body,
//       restaurant: req.params.restaurantId
//     };

//     // Convert string values to appropriate types
//     if (foodData.price) foodData.price = parseFloat(foodData.price);
//     if (foodData.discountPrice) foodData.discountPrice = parseFloat(foodData.discountPrice);
//     if (foodData.preparationTime) foodData.preparationTime = parseInt(foodData.preparationTime);
//     if (foodData.isVeg) foodData.isVeg = foodData.isVeg === 'true';
//     if (foodData.isAvailable) foodData.isAvailable = foodData.isAvailable === 'true';

//     // Parse JSON strings if they exist
//     if (req.body.ingredients) {
//       try {
//         foodData.ingredients = JSON.parse(req.body.ingredients);
//       } catch (e) {
//         foodData.ingredients = Array.isArray(req.body.ingredients) ? req.body.ingredients : [req.body.ingredients];
//       }
//     }

//     if (req.body.allergens) {
//       try {
//         foodData.allergens = JSON.parse(req.body.allergens);
//       } catch (e) {
//         foodData.allergens = Array.isArray(req.body.allergens) ? req.body.allergens : [req.body.allergens];
//       }
//     }

//     if (req.body.tags) {
//       try {
//         foodData.tags = JSON.parse(req.body.tags);
//       } catch (e) {
//         foodData.tags = Array.isArray(req.body.tags) ? req.body.tags : [req.body.tags];
//       }
//     }

//     if (req.body.nutrition) {
//       try {
//         const nutrition = JSON.parse(req.body.nutrition);
//         // Convert nutrition values to numbers
//         Object.keys(nutrition).forEach(key => {
//           if (nutrition[key]) nutrition[key] = parseFloat(nutrition[key]);
//         });
//         foodData.nutrition = nutrition;
//       } catch (e) {
//         foodData.nutrition = {};
//       }
//     }

//     if (req.body.addons) {
//       try {
//         const addons = JSON.parse(req.body.addons);
//         // Convert addon prices to numbers
//         foodData.addons = addons.map(addon => ({
//           ...addon,
//           price: parseFloat(addon.price) || 0,
//           isAvailable: addon.isAvailable === 'true' || addon.isAvailable === true
//         }));
//       } catch (e) {
//         foodData.addons = [];
//       }
//     }

//     // Handle image upload
//     if (req.files && req.files.length > 0) {
//       const uploadedImages = handleFileUpload(req.files, 'foods');
//       foodData.images = uploadedImages;
//     }

//     const food = await Food.create(foodData);

//     // Update restaurant's food count
//     await Restaurant.findByIdAndUpdate(req.params.restaurantId, {
//       $inc: { 'stats.totalFoodItems': 1 }
//     });

//     res.status(201).json({
//       success: true,
//       data: {
//         food: food.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Create food error:', error);
    
//     // Clean up uploaded images if food creation fails
//     if (req.files && req.files.length > 0) {
//       try {
//         const filePaths = req.files.map(file => file.path).filter(Boolean);
//         if (filePaths.length > 0) {
//           deleteFiles(filePaths);
//         }
//       } catch (cleanupError) {
//         console.error('Image cleanup error:', cleanupError);
//       }
//     }

//     // Handle duplicate key errors
//     if (error.code === 11000) {
//       return res.status(400).json({
//         success: false,
//         message: 'Food item with this name already exists in this restaurant'
//       });
//     }

//     // Handle validation errors
//     if (error.name === 'ValidationError') {
//       const errors = Object.values(error.errors).map(err => err.message);
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors
//       });
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Error creating food item',
//       error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
//     });
//   }
// };

// // @desc    Update food item
// // @route   PUT /api/foods/:id
// // @access  Private (Restaurant Owner, Admin)
// exports.updateFood = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     let food = await Food.findById(req.params.id).populate('restaurant');

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     // Check ownership (unless admin)
//     if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to update this food item'
//       });
//     }

//     const updateData = { ...req.body };

//     // Convert string values to appropriate types
//     if (updateData.price) updateData.price = parseFloat(updateData.price);
//     if (updateData.discountPrice) updateData.discountPrice = parseFloat(updateData.discountPrice);
//     if (updateData.preparationTime) updateData.preparationTime = parseInt(updateData.preparationTime);
//     if (updateData.isVeg !== undefined) updateData.isVeg = updateData.isVeg === 'true';
//     if (updateData.isAvailable !== undefined) updateData.isAvailable = updateData.isAvailable === 'true';

//     // Parse JSON strings if they exist
//     if (req.body.ingredients) {
//       try {
//         updateData.ingredients = JSON.parse(req.body.ingredients);
//       } catch (e) {
//         updateData.ingredients = Array.isArray(req.body.ingredients) ? req.body.ingredients : [req.body.ingredients];
//       }
//     }

//     if (req.body.allergens) {
//       try {
//         updateData.allergens = JSON.parse(req.body.allergens);
//       } catch (e) {
//         updateData.allergens = Array.isArray(req.body.allergens) ? req.body.allergens : [req.body.allergens];
//       }
//     }

//     if (req.body.tags) {
//       try {
//         updateData.tags = JSON.parse(req.body.tags);
//       } catch (e) {
//         updateData.tags = Array.isArray(req.body.tags) ? req.body.tags : [req.body.tags];
//       }
//     }

//     if (req.body.nutrition) {
//       try {
//         const nutrition = JSON.parse(req.body.nutrition);
//         Object.keys(nutrition).forEach(key => {
//           if (nutrition[key]) nutrition[key] = parseFloat(nutrition[key]);
//         });
//         updateData.nutrition = nutrition;
//       } catch (e) {
//         updateData.nutrition = food.nutrition;
//       }
//     }

//     if (req.body.addons) {
//       try {
//         const addons = JSON.parse(req.body.addons);
//         updateData.addons = addons.map(addon => ({
//           ...addon,
//           price: parseFloat(addon.price) || 0,
//           isAvailable: addon.isAvailable === 'true' || addon.isAvailable === true
//         }));
//       } catch (e) {
//         updateData.addons = food.addons;
//       }
//     }

//     // Handle image upload for new images
//     if (req.files && req.files.length > 0) {
//       const uploadedImages = handleFileUpload(req.files, 'foods');

//       // Add new images to existing ones or replace based on client request
//       if (req.body.replaceImages === 'true') {
//         // Delete old images from file system
//         if (food.images && food.images.length > 0) {
//           const oldFilePaths = food.images.map(img => img.path.replace('/uploads/', ''));
//           deleteFiles(oldFilePaths);
//         }
//         updateData.images = uploadedImages;
//       } else {
//         updateData.images = [...food.images, ...uploadedImages];
//       }
//     }

//     food = await Food.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       {
//         new: true,
//         runValidators: true
//       }
//     ).populate('restaurant');

//     res.status(200).json({
//       success: true,
//       data: {
//         food: food.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Update food error:', error);
    
//     // Clean up uploaded images if update fails
//     if (req.files && req.files.length > 0) {
//       try {
//         const filePaths = req.files.map(file => file.path).filter(Boolean);
//         if (filePaths.length > 0) {
//           deleteFiles(filePaths);
//         }
//       } catch (cleanupError) {
//         console.error('Image cleanup error:', cleanupError);
//       }
//     }

//     if (error.name === 'ValidationError') {
//       const errors = Object.values(error.errors).map(err => err.message);
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors
//       });
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Error updating food item',
//       error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
//     });
//   }
// };

// // @desc    Delete food item
// // @route   DELETE /api/foods/:id
// // @access  Private (Restaurant Owner, Admin)
// exports.deleteFood = async (req, res) => {
//   try {
//     const food = await Food.findById(req.params.id).populate('restaurant');

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     // Check ownership (unless admin)
//     if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to delete this food item'
//       });
//     }

//     // Delete images from file system
//     if (food.images && food.images.length > 0) {
//       const filePaths = food.images.map(img => img.path.replace('/uploads/', ''));
//       deleteFiles(filePaths);
//     }

//     await Food.findByIdAndDelete(req.params.id);

//     // Update restaurant stats
//     await Restaurant.findByIdAndUpdate(food.restaurant._id, {
//       $inc: { 'stats.totalFoodItems': -1 }
//     });

//     res.status(200).json({
//       success: true,
//       message: 'Food item deleted successfully'
//     });
//   } catch (error) {
//     console.error('Delete food error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error deleting food item',
//       error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
//     });
//   }
// };

// // @desc    Get popular food items
// // @route   GET /api/foods/popular
// // @access  Public
// exports.getPopularFoods = async (req, res) => {
//   try {
//     const { limit = 10, restaurantId } = req.query;

//     let query = { isAvailable: true };
//     if (restaurantId) {
//       query.restaurant = restaurantId;
//     }

//     const foods = await Food.find(query)
//       .populate('restaurant', 'name images rating')
//       .sort({ totalOrders: -1, rating: -1 })
//       .limit(parseInt(limit));

//     res.status(200).json({
//       success: true,
//       count: foods.length,
//       data: {
//         foods: foods.map(food => food.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get popular foods error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching popular food items'
//     });
//   }
// };

// // @desc    Search food items
// // @route   GET /api/foods/search
// // @access  Public
// exports.searchFoods = async (req, res) => {
//   try {
//     const { q, restaurantId, category, limit = 10 } = req.query;

//     if (!q || q.trim().length < 2) {
//       return res.status(400).json({
//         success: false,
//         message: 'Search query must be at least 2 characters long'
//       });
//     }

//     let query = {
//       isAvailable: true,
//       $or: [
//         { name: { $regex: q, $options: 'i' } },
//         { description: { $regex: q, $options: 'i' } },
//         { category: { $regex: q, $options: 'i' } },
//         { tags: { $in: [new RegExp(q, 'i')] } }
//       ]
//     };

//     if (restaurantId) {
//       query.restaurant = restaurantId;
//     }

//     if (category) {
//       query.category = category;
//     }

//     const foods = await Food.find(query)
//       .populate('restaurant', 'name images rating deliveryTime')
//       .sort({ rating: -1, totalOrders: -1 })
//       .limit(parseInt(limit));

//     res.status(200).json({
//       success: true,
//       count: foods.length,
//       data: {
//         foods: foods.map(food => food.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Search foods error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error searching food items'
//     });
//   }
// };

// // @desc    Get food categories for a restaurant
// // @route   GET /api/restaurants/:restaurantId/categories
// // @access  Public
// exports.getFoodCategories = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.restaurantId);
//     if (!restaurant || !restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     const categories = await Food.aggregate([
//       {
//         $match: {
//           restaurant: restaurant._id,
//           isAvailable: true
//         }
//       },
//       {
//         $group: {
//           _id: '$category',
//           count: { $sum: 1 },
//           items: {
//             $push: {
//               id: '$_id',
//               name: '$name',
//               price: '$price',
//               discountPrice: '$discountPrice',
//               images: '$images',
//               isVeg: '$isVeg',
//               rating: '$rating'
//             }
//           }
//         }
//       },
//       {
//         $project: {
//           name: '$_id',
//           count: 1,
//           items: { $slice: ['$items', 4] },
//           _id: 0
//         }
//       },
//       { $sort: { name: 1 } }
//     ]);

//     res.status(200).json({
//       success: true,
//       data: {
//         categories
//       }
//     });
//   } catch (error) {
//     console.error('Get food categories error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching food categories'
//     });
//   }
// };

// // @desc    Update food availability
// // @route   PATCH /api/foods/:id/availability
// // @access  Private (Restaurant Owner, Admin)
// exports.updateAvailability = async (req, res) => {
//   try {
//     const { isAvailable } = req.body;

//     const food = await Food.findById(req.params.id).populate('restaurant');

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     // Check ownership (unless admin)
//     if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to update this food item'
//       });
//     }

//     food.isAvailable = isAvailable;
//     await food.save();

//     res.status(200).json({
//       success: true,
//       data: {
//         food: food.formattedInfo
//       },
//       message: `Food item ${isAvailable ? 'activated' : 'deactivated'} successfully`
//     });
//   } catch (error) {
//     console.error('Update food availability error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating food availability'
//     });
//   }
// };

// // @desc    Update food rating
// // @route   PATCH /api/foods/:id/rating
// // @access  Private
// exports.updateRating = async (req, res) => {
//   try {
//     const { rating } = req.body;
//     const userId = req.user.id;

//     if (rating < 1 || rating > 5) {
//       return res.status(400).json({
//         success: false,
//         message: 'Rating must be between 1 and 5'
//       });
//     }

//     const food = await Food.findById(req.params.id);

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     await food.updateRating(rating);

//     res.status(200).json({
//       success: true,
//       data: {
//         food: food.formattedInfo
//       },
//       message: 'Rating updated successfully'
//     });
//   } catch (error) {
//     console.error('Update food rating error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating food rating'
//     });
//   }
// };

// // @desc    Get foods by multiple IDs
// // @route   POST /api/foods/by-ids
// // @access  Public
// exports.getFoodsByIds = async (req, res) => {
//   try {
//     const { foodIds } = req.body;

//     if (!foodIds || !Array.isArray(foodIds) || foodIds.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Food IDs array is required'
//       });
//     }

//     const foods = await Food.find({
//       _id: { $in: foodIds },
//       isAvailable: true
//     }).populate('restaurant', 'name images');

//     res.status(200).json({
//       success: true,
//       count: foods.length,
//       data: {
//         foods: foods.map(food => food.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get foods by IDs error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching food items'
//     });
//   }
// };

// // @desc    Increment food order count
// // @route   PATCH /api/foods/:id/increment-orders
// // @access  Private
// exports.incrementOrderCount = async (req, res) => {
//   try {
//     const food = await Food.findById(req.params.id);

//     if (!food) {
//       return res.status(404).json({
//         success: false,
//         message: 'Food item not found'
//       });
//     }

//     await food.incrementOrderCount();

//     res.status(200).json({
//       success: true,
//       message: 'Order count incremented successfully'
//     });
//   } catch (error) {
//     console.error('Increment order count error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error incrementing order count'
//     });
//   }
// };



const Food = require('../models/Food');
const Restaurant = require('../models/Restaurant');
const { validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

// Helper function to handle file uploads
const handleFileUpload = (files, uploadPath = 'foods') => {
  if (!files || files.length === 0) return [];

  const uploadDir = path.join(__dirname, '../uploads', uploadPath);
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const uploadedImages = [];

  files.forEach(file => {
    const filename = `${uploadPath}_${Date.now()}_${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`;
    const filepath = path.join(uploadDir, filename);
    
    // Save file to disk
    fs.writeFileSync(filepath, file.buffer);
    
    uploadedImages.push({
      filename: filename,
      path: `/uploads/${uploadPath}/${filename}`,
      originalName: file.originalname
    });
  });

  return uploadedImages;
};

// Helper function to delete files
const deleteFiles = (filePaths) => {
  filePaths.forEach(filePath => {
    const fullPath = path.join(__dirname, '..', filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  });
};

// @desc    Get all food items for a restaurant
// @route   GET /api/restaurants/:restaurantId/foods
// @access  Public
exports.getFoods = async (req, res) => {
  try {
    const { category, isAvailable = 'true', sortBy = 'order' } = req.query;

    // Check if restaurant exists and is active
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    if (!restaurant.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Restaurant is not active'
      });
    }

    // Build query
    const query = { restaurant: req.params.restaurantId };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (isAvailable !== 'all') {
      query.isAvailable = isAvailable === 'true';
    }

    // Sort options
    let sortOptions = {};
    switch (sortBy) {
      case 'name':
        sortOptions = { name: 1 };
        break;
      case 'price':
        sortOptions = { price: 1 };
        break;
      case 'rating':
        sortOptions = { rating: -1 };
        break;
      case 'popular':
        sortOptions = { totalOrders: -1 };
        break;
      default:
        sortOptions = { order: 1, name: 1 };
    }

    const foods = await Food.find(query).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    console.error('Get foods error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching food items'
    });
  }
};

// @desc    Get single food item
// @route   GET /api/foods/:id
// @access  Public
exports.getFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurant', 'name images address contact');

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    res.status(200).json({
      success: true,
      data: food
    });
  } catch (error) {
    console.error('Get food error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching food item'
    });
  }
};

// @desc    Create food item
// @route   POST /api/restaurants/:restaurantId/foods
// @access  Private (Restaurant Owner, Admin)
exports.createFood = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Check if restaurant exists and user owns it
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Check ownership (unless admin)
    if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add food items to this restaurant'
      });
    }

    // Handle image upload
    let uploadedImages = [];
    if (req.files && req.files.length > 0) {
      uploadedImages = handleFileUpload(req.files, 'foods');
    }

    const foodData = {
      ...req.body,
      restaurant: req.params.restaurantId,
      images: uploadedImages
    };

    // Convert string values to appropriate types
    if (foodData.price) foodData.price = parseFloat(foodData.price);
    if (foodData.discountPrice) foodData.discountPrice = parseFloat(foodData.discountPrice);
    if (foodData.preparationTime) foodData.preparationTime = parseInt(foodData.preparationTime);
    if (foodData.isVeg) foodData.isVeg = foodData.isVeg === 'true';
    if (foodData.isAvailable) foodData.isAvailable = foodData.isAvailable === 'true';

    // Parse JSON strings if they exist
    if (req.body.ingredients) {
      try {
        foodData.ingredients = JSON.parse(req.body.ingredients);
      } catch (e) {
        foodData.ingredients = Array.isArray(req.body.ingredients) ? req.body.ingredients : [req.body.ingredients];
      }
    }

    if (req.body.allergens) {
      try {
        foodData.allergens = JSON.parse(req.body.allergens);
      } catch (e) {
        foodData.allergens = Array.isArray(req.body.allergens) ? req.body.allergens : [req.body.allergens];
      }
    }

    if (req.body.tags) {
      try {
        foodData.tags = JSON.parse(req.body.tags);
      } catch (e) {
        foodData.tags = Array.isArray(req.body.tags) ? req.body.tags : [req.body.tags];
      }
    }

    const food = await Food.create(foodData);

    // Update restaurant's food count
    await Restaurant.findByIdAndUpdate(req.params.restaurantId, {
      $inc: { 'stats.totalFoodItems': 1 }
    });

    res.status(201).json({
      success: true,
      data: food
    });
  } catch (error) {
    console.error('Create food error:', error);
    
    // Clean up uploaded images if food creation fails
    if (req.files && req.files.length > 0) {
      try {
        const filePaths = req.files.map(file => file.path).filter(Boolean);
        if (filePaths.length > 0) {
          deleteFiles(filePaths);
        }
      } catch (cleanupError) {
        console.error('Image cleanup error:', cleanupError);
      }
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Food item with this name already exists in this restaurant'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating food item',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

// @desc    Update food item
// @route   PUT /api/foods/:id
// @access  Private (Restaurant Owner, Admin)
exports.updateFood = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    let food = await Food.findById(req.params.id).populate('restaurant');

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Check ownership (unless admin)
    if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this food item'
      });
    }

    const updateData = { ...req.body };

    // Handle image upload for new images
    if (req.files && req.files.length > 0) {
      const uploadedImages = handleFileUpload(req.files, 'foods');

      // Add new images to existing ones or replace based on client request
      if (req.body.replaceImages === 'true') {
        // Delete old images from file system
        if (food.images && food.images.length > 0) {
          const oldFilePaths = food.images.map(img => img.path);
          deleteFiles(oldFilePaths);
        }
        updateData.images = uploadedImages;
      } else {
        updateData.images = [...food.images, ...uploadedImages];
      }
    }

    food = await Food.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    ).populate('restaurant');

    res.status(200).json({
      success: true,
      data: food
    });
  } catch (error) {
    console.error('Update food error:', error);
    
    // Clean up uploaded images if update fails
    if (req.files && req.files.length > 0) {
      try {
        const filePaths = req.files.map(file => file.path).filter(Boolean);
        if (filePaths.length > 0) {
          deleteFiles(filePaths);
        }
      } catch (cleanupError) {
        console.error('Image cleanup error:', cleanupError);
      }
    }

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating food item',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

// @desc    Delete food item
// @route   DELETE /api/foods/:id
// @access  Private (Restaurant Owner, Admin)
exports.deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurant');

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Check ownership (unless admin)
    if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this food item'
      });
    }

    // Delete images from file system
    if (food.images && food.images.length > 0) {
      const filePaths = food.images.map(img => img.path);
      deleteFiles(filePaths);
    }

    await Food.findByIdAndDelete(req.params.id);

    // Update restaurant stats
    await Restaurant.findByIdAndUpdate(food.restaurant._id, {
      $inc: { 'stats.totalFoodItems': -1 }
    });

    res.status(200).json({
      success: true,
      message: 'Food item deleted successfully'
    });
  } catch (error) {
    console.error('Delete food error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting food item',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

// @desc    Get popular food items
// @route   GET /api/foods/popular
// @access  Public
exports.getPopularFoods = async (req, res) => {
  try {
    const { limit = 10, restaurantId } = req.query;

    let query = { isAvailable: true };
    if (restaurantId) {
      query.restaurant = restaurantId;
    }

    const foods = await Food.find(query)
      .populate('restaurant', 'name images rating')
      .sort({ totalOrders: -1, rating: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    console.error('Get popular foods error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching popular food items'
    });
  }
};

// @desc    Search food items
// @route   GET /api/foods/search
// @access  Public
exports.searchFoods = async (req, res) => {
  try {
    const { q, restaurantId, category, limit = 10 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters long'
      });
    }

    let query = {
      isAvailable: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ]
    };

    if (restaurantId) {
      query.restaurant = restaurantId;
    }

    if (category) {
      query.category = category;
    }

    const foods = await Food.find(query)
      .populate('restaurant', 'name images rating deliveryTime')
      .sort({ rating: -1, totalOrders: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    console.error('Search foods error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching food items'
    });
  }
};

// @desc    Get food categories for a restaurant
// @route   GET /api/restaurants/:restaurantId/categories
// @access  Public
exports.getFoodCategories = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    if (!restaurant.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Restaurant is not active'
      });
    }

    const categories = await Food.aggregate([
      {
        $match: {
          restaurant: restaurant._id,
          isAvailable: true
        }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          items: {
            $push: {
              id: '$_id',
              name: '$name',
              price: '$price',
              discountPrice: '$discountPrice',
              images: '$images',
              isVeg: '$isVeg',
              rating: '$rating'
            }
          }
        }
      },
      {
        $project: {
          name: '$_id',
          count: 1,
          items: { $slice: ['$items', 4] },
          _id: 0
        }
      },
      { $sort: { name: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Get food categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching food categories'
    });
  }
};

// @desc    Update food availability
// @route   PATCH /api/foods/:id/availability
// @access  Private (Restaurant Owner, Admin)
exports.updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;

    const food = await Food.findById(req.params.id).populate('restaurant');

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Check ownership (unless admin)
    if (food.restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this food item'
      });
    }

    food.isAvailable = isAvailable;
    await food.save();

    res.status(200).json({
      success: true,
      data: food,
      message: `Food item ${isAvailable ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    console.error('Update food availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating food availability'
    });
  }
};