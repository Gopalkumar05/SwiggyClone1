
// const Restaurant = require('../models/Restaurant');
// const Food = require('../models/Food');
// const Review = require('../models/Review');
// const User = require('../models/User');
// const { validationResult } = require('express-validator');
// const fs = require('fs');
// const path = require('path');

// // Helper function to delete files
// const deleteFiles = (filePaths) => {
//   filePaths.forEach(filePath => {
//     const fullPath = path.join(__dirname, '../uploads', filePath);
//     if (fs.existsSync(fullPath)) {
//       fs.unlinkSync(fullPath);
//       console.log(`🗑️ Deleted file: ${fullPath}`);
//     }
//   });
// };

// // @desc    Get all restaurants
// // @route   GET /api/restaurants
// // @access  Public
// exports.getRestaurants = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 12,
//       cuisine,
//       rating,
//       deliveryTime,
//       minOrder,
//       search,
//       sortBy = 'rating',
//       lat,
//       lng,
//       radius = 5000,
//       isOpen
//     } = req.query;

//     console.log('🔵 GET RESTAURANTS - Query parameters:', req.query);

//     // Build query
//     let query = { isActive: true };

//     // Search by name or cuisine
//     if (search && search.trim() !== '') {
//       query.$or = [
//         { name: { $regex: search, $options: 'i' } },
//         { cuisine: { $in: [new RegExp(search, 'i')] } },
//         { description: { $regex: search, $options: 'i' } }
//       ];
//     }

//     // Filter by cuisine - handle both string and array formats
//     if (cuisine) {
//       if (Array.isArray(cuisine)) {
//         query.cuisine = { $in: cuisine };
//       } else {
//         query.cuisine = { $in: [cuisine] };
//       }
//     }

//     // Filter by rating - handle both string and number
//     if (rating && rating !== '0') {
//       query.rating = { $gte: parseFloat(rating) };
//     }

//     // Filter by delivery time - handle max delivery time
//     if (deliveryTime && deliveryTime !== '') {
//       query['deliveryTime.max'] = { $lte: parseInt(deliveryTime) };
//     }

//     // Filter by minimum order amount
//     if (minOrder && minOrder !== '0') {
//       query.minOrderAmount = { $lte: parseFloat(minOrder) };
//     }

//     // Filter by open status - handle string 'true'/'false'
//     if (isOpen !== undefined && isOpen !== '') {
//       query.isOpen = isOpen === 'true';
//     }

//     // Location-based filtering
//     if (lat && lng) {
//       query.location = {
//         $near: {
//           $geometry: {
//             type: 'Point',
//             coordinates: [parseFloat(lng), parseFloat(lat)]
//           },
//           $maxDistance: parseInt(radius)
//         }
//       };
//     }

//     console.log('📋 Final query:', JSON.stringify(query, null, 2));

//     // Sort options
//     let sortOptions = {};
//     switch (sortBy) {
//       case 'rating':
//         sortOptions = { rating: -1, totalRatings: -1 };
//         break;
//       case 'deliveryTime':
//         sortOptions = { 'deliveryTime.min': 1 };
//         break;
//       case 'deliveryCharge':
//         sortOptions = { deliveryCharge: 1 };
//         break;
//       case 'minOrder':
//         sortOptions = { minOrderAmount: 1 };
//         break;
//       case 'name':
//         sortOptions = { name: 1 };
//         break;
//       default:
//         sortOptions = { rating: -1, totalRatings: -1 };
//     }

//     // Execute query with pagination
//     const skip = (page - 1) * limit;
    
//     const restaurants = await Restaurant.find(query)
//       .populate('owner', 'name email phone')
//       .sort(sortOptions)
//       .skip(skip)
//       .limit(parseInt(limit));

//     const total = await Restaurant.countDocuments(query);

//     console.log(`✅ Found ${restaurants.length} restaurants out of ${total} total`);

//     res.status(200).json({
//       success: true,
//       count: restaurants.length,
//       pagination: {
//         page: parseInt(page),
//         limit: parseInt(limit),
//         total,
//         pages: Math.ceil(total / limit)
//       },
//       data: {
//         restaurants: restaurants.map(restaurant => {
//           // Ensure all required fields are present
//           const restaurantData = restaurant.formattedInfo || restaurant.toObject();
//           return {
//             _id: restaurantData._id,
//             name: restaurantData.name,
//             description: restaurantData.description,
//             cuisine: restaurantData.cuisine || [],
//             images: restaurantData.images || [],
//             rating: restaurantData.rating || 0,
//             totalRatings: restaurantData.totalRatings || 0,
//             deliveryTime: restaurantData.deliveryTime || { min: 30, max: 45 },
//             deliveryCharge: restaurantData.deliveryCharge || 0,
//             minOrderAmount: restaurantData.minOrderAmount || 0,
//             address: restaurantData.address || {},
//             isOpen: restaurantData.isOpen !== undefined ? restaurantData.isOpen : true,
//             isActive: restaurantData.isActive !== undefined ? restaurantData.isActive : true,
//             features: restaurantData.features || {},
//             openingHours: restaurantData.openingHours || { open: '09:00', close: '23:00' }
//           };
//         })
//       }
//     });
//   } catch (error) {
//     console.error('💥 Get restaurants error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching restaurants',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// };

// // @desc    Get single restaurant
// // @route   GET /api/restaurants/:id
// // @access  Public
// exports.getRestaurant = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.id)
//       .populate('owner', 'name email phone');

//     if (!restaurant) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     if (!restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         restaurant: restaurant.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Get restaurant error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching restaurant'
//     });
//   }
// };

// // @desc    Get restaurant menu
// // @route   GET /api/restaurants/:id/menu
// // @access  Public
// exports.getRestaurantMenu = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.id);

//     if (!restaurant || !restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     // Get all available food items for this restaurant
//     const foods = await Food.find({
//       restaurant: req.params.id,
//       isAvailable: true
//     }).sort({ category: 1, order: 1, name: 1 });

//     // Group by category
//     const menuByCategory = foods.reduce((acc, food) => {
//       const category = food.category;
//       if (!acc[category]) {
//         acc[category] = [];
//       }
//       acc[category].push(food.formattedInfo);
//       return acc;
//     }, {});

//     res.status(200).json({
//       success: true,
//       data: {
//         restaurant: {
//           id: restaurant._id,
//           name: restaurant.name,
//           isOpen: restaurant.isCurrentlyOpen()
//         },
//         menu: menuByCategory
//       }
//     });
//   } catch (error) {
//     console.error('Get restaurant menu error:', error);
//     if (error.name === 'CastError') {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching restaurant menu'
//     });
//   }
// };

// // @desc    Create restaurant
// // @route   POST /api/restaurants
// // @access  Private (Restaurant Owner, Admin)
// exports.createRestaurant = async (req, res) => {
//   const cleanup = () => {
//     if (req.files && req.files.length > 0) {
//       req.files.forEach(file => {
//         if (file.path && fs.existsSync(file.path)) {
//           fs.unlinkSync(file.path);
//           console.log(`🗑️ Cleaned up file: ${file.path}`);
//         }
//       });
//     }
//   };

//   try {
//     console.log('🔵 CREATE RESTAURANT - Request received');
//     console.log('📦 Request body:', req.body);
//     console.log('📦 Request files:', req.files);
//     console.log('👤 User:', req.user);

//     // Check if user is authenticated
//     if (!req.user) {
//       console.log('❌ No user found in request');
//       cleanup();
//       return res.status(401).json({
//         success: false,
//         message: 'Not authorized'
//       });
//     }

//     // Parse form data and handle cuisine array properly
//     const restaurantData = {
//       name: req.body.name,
//       description: req.body.description,
//       // ✅ FIX: Handle cuisine properly - convert string to array if needed
//       cuisine: Array.isArray(req.body.cuisine) ? req.body.cuisine : 
//                (typeof req.body.cuisine === 'string' ? [req.body.cuisine] : []),
//       address: {
//         street: req.body['address[street]'] || req.body.street,
//         city: req.body['address[city]'] || req.body.city,
//         state: req.body['address[state]'] || req.body.state,
//         pincode: req.body['address[pincode]'] || req.body.pincode,
//         location: {
//           type: 'Point',
//           coordinates: [0, 0] // Default coordinates
//         }
//       },
//       contact: {
//         phone: req.body['contact[phone]'] || req.body.phone,
//         email: req.body['contact[email]'] || req.body.email
//       },
//       openingHours: {
//         open: req.body['openingHours[open]'] || req.body.openTime || '09:00',
//         close: req.body['openingHours[close]'] || req.body.closeTime || '23:00'
//       },
//       deliveryTime: {
//         min: parseInt(req.body['deliveryTime[min]'] || req.body.minDeliveryTime || 30),
//         max: parseInt(req.body['deliveryTime[max]'] || req.body.maxDeliveryTime || 45)
//       },
//       deliveryCharge: parseFloat(req.body.deliveryCharge || 0),
//       minOrderAmount: parseFloat(req.body.minOrderAmount || 0),
//       isOpen: req.body.isOpen === 'true' || req.body.isOpen === true,
//       isActive: req.body.isActive === 'true' || req.body.isActive === true,
//       features: {
//         pureVeg: req.body['features[pureVeg]'] === 'true' || req.body.pureVeg === 'true',
//         offersDelivery: req.body['features[offersDelivery]'] === 'true' || req.body.offersDelivery === 'true',
//         offersTakeaway: req.body['features[offersTakeaway]'] === 'true' || req.body.offersTakeaway === 'true',
//         hasParking: req.body['features[hasParking]'] === 'true' || req.body.hasParking === 'true',
//         hasWifi: req.body['features[hasWifi]'] === 'true' || req.body.hasWifi === 'true'
//       },
//       owner: req.user.id
//     };

//     // Process uploaded files
//     if (req.files && req.files.length > 0) {
//       restaurantData.images = req.files.map(file => ({
//         public_id: file.filename,
//         url: `/uploads/restaurants/${file.filename}`,
//         originalName: file.originalname,
//         size: file.size,
//         mimetype: file.mimetype
//       }));
//     } else {
//       restaurantData.images = [];
//     }

//     console.log('🚀 Final restaurant data:', JSON.stringify(restaurantData, null, 2));

//     // ✅ FIX: SIMPLIFIED VALIDATION - Remove complex validators temporarily
//     const validationErrors = [];

//     // Basic required field validation only
//     if (!restaurantData.name || !restaurantData.name.trim()) {
//       validationErrors.push({ field: 'name', message: 'Restaurant name is required' });
//     }

//     if (!restaurantData.description || !restaurantData.description.trim()) {
//       validationErrors.push({ field: 'description', message: 'Restaurant description is required' });
//     }

//     // ✅ FIX: Cuisine validation - handle both array and string
//     if (!restaurantData.cuisine || restaurantData.cuisine.length === 0) {
//       validationErrors.push({ field: 'cuisine', message: 'At least one cuisine type is required' });
//     }

//     if (!restaurantData.address.street || !restaurantData.address.street.trim()) {
//       validationErrors.push({ field: 'address.street', message: 'Street address is required' });
//     }

//     if (!restaurantData.address.city || !restaurantData.address.city.trim()) {
//       validationErrors.push({ field: 'address.city', message: 'City is required' });
//     }

//     if (!restaurantData.address.state || !restaurantData.address.state.trim()) {
//       validationErrors.push({ field: 'address.state', message: 'State is required' });
//     }

//     if (!restaurantData.address.pincode || !restaurantData.address.pincode.trim()) {
//       validationErrors.push({ field: 'address.pincode', message: 'Pincode is required' });
//     }

//     if (!restaurantData.contact.phone || !restaurantData.contact.phone.trim()) {
//       validationErrors.push({ field: 'contact.phone', message: 'Phone number is required' });
//     }

//     if (!restaurantData.contact.email || !restaurantData.contact.email.trim()) {
//       validationErrors.push({ field: 'contact.email', message: 'Email is required' });
//     }

//     // ✅ FIX: Remove complex validators temporarily for testing
//     /*
//     // Validate email format
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (restaurantData.contact.email && !emailRegex.test(restaurantData.contact.email)) {
//       validationErrors.push({ field: 'contact.email', message: 'Valid email is required' });
//     }

//     // Validate phone format (basic)
//     const phoneRegex = /^[0-9]{10}$/;
//     if (restaurantData.contact.phone && !phoneRegex.test(restaurantData.contact.phone.replace(/\D/g, ''))) {
//       validationErrors.push({ field: 'contact.phone', message: 'Valid 10-digit phone number is required' });
//     }
//     */

//     if (validationErrors.length > 0) {
//       console.log('❌ Validation errors:', validationErrors);
//       cleanup();
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: validationErrors
//       });
//     }

//     // ✅ FIX: Log the data before creating
//     console.log('🎯 Creating restaurant with data:', {
//       name: restaurantData.name,
//       cuisine: restaurantData.cuisine,
//       cuisineType: typeof restaurantData.cuisine,
//       isArray: Array.isArray(restaurantData.cuisine)
//     });

//     // Create the restaurant
//     const restaurant = await Restaurant.create(restaurantData);
    
//     console.log('✅ Restaurant created successfully:', restaurant._id);

//     // Populate the owner field before sending response
//     await restaurant.populate('owner', 'name email phone');

//     res.status(201).json({
//       success: true,
//       data: {
//         restaurant: restaurant.formattedInfo || restaurant
//       },
//       message: 'Restaurant created successfully'
//     });

//   } catch (error) {
//     console.error('💥 CREATE RESTAURANT ERROR:', error);
    
//     // Clean up uploaded files
//     cleanup();

//     // Handle specific error types
//     if (error.name === 'ValidationError') {
//       console.error('📋 Mongoose Validation Errors:');
//       const mongooseErrors = Object.values(error.errors).map(err => ({
//         field: err.path,
//         message: err.message
//       }));
      
//       Object.values(error.errors).forEach(err => {
//         console.error(`   - ${err.path}: ${err.message}`);
//       });
      
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: mongooseErrors
//       });
//     }

//     // Handle duplicate key errors
//     if (error.code === 11000) {
//       const field = Object.keys(error.keyValue)[0];
//       return res.status(400).json({
//         success: false,
//         message: `Restaurant with this ${field} already exists`,
//         errors: [{ field, message: `${field} already exists` }]
//       });
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Error creating restaurant',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// };

// // @desc    Update restaurant
// // @route   PUT /api/restaurants/:id
// // @access  Private (Restaurant Owner, Admin)
// exports.updateRestaurant = async (req, res) => {
//   const cleanup = () => {
//     if (req.files && req.files.length > 0) {
//       req.files.forEach(file => {
//         if (file.path && fs.existsSync(file.path)) {
//           fs.unlinkSync(file.path);
//           console.log(`🗑️ Cleaned up file: ${file.path}`);
//         }
//       });
//     }
//   };

//   try {
//     let restaurant = await Restaurant.findById(req.params.id);

//     if (!restaurant) {
//       cleanup();
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     // Check ownership (unless admin)
//     if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
//       cleanup();
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to update this restaurant'
//       });
//     }

//     // Handle cuisine data properly
//     if (req.body.cuisine) {
//       if (typeof req.body.cuisine === 'string') {
//         req.body.cuisine = [req.body.cuisine];
//       }
//     }

//     // Handle image upload for new images
//     if (req.files && req.files.length > 0) {
//       console.log('📸 Adding new images to restaurant');
      
//       const newImages = req.files.map(file => ({
//         public_id: file.filename,
//         url: `/uploads/restaurants/${file.filename}`,
//         originalName: file.originalname,
//         size: file.size,
//         mimetype: file.mimetype
//       }));
      
//       // Add new images to existing ones
//       req.body.images = [...restaurant.images, ...newImages];
//     } else {
//       // Keep existing images if no new ones
//       req.body.images = restaurant.images;
//     }

//     restaurant = await Restaurant.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true
//       }
//     ).populate('owner', 'name email phone');

//     res.status(200).json({
//       success: true,
//       data: {
//         restaurant: restaurant.formattedInfo
//       },
//       message: 'Restaurant updated successfully'
//     });
//   } catch (error) {
//     console.error('Update restaurant error:', error);
    
//     // Clean up uploaded files if update fails
//     cleanup();

//     res.status(500).json({
//       success: false,
//       message: 'Error updating restaurant'
//     });
//   }
// };

// // @desc    Delete restaurant
// // @route   DELETE /api/restaurants/:id
// // @access  Private (Restaurant Owner, Admin)
// exports.deleteRestaurant = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.id);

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
//         message: 'Not authorized to delete this restaurant'
//       });
//     }

//     // Delete images from file system
//     if (restaurant.images && restaurant.images.length > 0) {
//       const filePaths = restaurant.images.map(img => 
//         path.join('restaurants', img.public_id)
//       );
//       deleteFiles(filePaths);
//     }

//     // Soft delete by setting isActive to false
//     restaurant.isActive = false;
//     await restaurant.save();

//     res.status(200).json({
//       success: true,
//       message: 'Restaurant deleted successfully'
//     });
//   } catch (error) {
//     console.error('Delete restaurant error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error deleting restaurant'
//     });
//   }
// };

// // @desc    Get featured restaurants
// // @route   GET /api/restaurants/featured
// // @access  Public
// exports.getFeaturedRestaurants = async (req, res) => {
//   try {
//     const { lat, lng, radius = 5000 } = req.query;

//     let query = { 
//       isActive: true, 
//       isOpen: true,
//       rating: { $gte: 4.0 },
//       totalRatings: { $gte: 50 }
//     };

//     // Location-based filtering
//     if (lat && lng) {
//       query.location = {
//         $near: {
//           $geometry: {
//             type: 'Point',
//             coordinates: [parseFloat(lng), parseFloat(lat)]
//           },
//           $maxDistance: parseInt(radius)
//         }
//       };
//     }

//     const restaurants = await Restaurant.find(query)
//       .sort({ rating: -1, totalRatings: -1 })
//       .limit(8);

//     res.status(200).json({
//       success: true,
//       count: restaurants.length,
//       data: {
//         restaurants: restaurants.map(restaurant => restaurant.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get featured restaurants error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching featured restaurants'
//     });
//   }
// };

// // @desc    Get popular cuisines
// // @route   GET /api/restaurants/cuisines
// // @access  Public
// exports.getPopularCuisines = async (req, res) => {
//   try {
//     const { lat, lng, radius = 5000 } = req.query;

//     let matchStage = { isActive: true, isOpen: true };

//     // Location-based matching
//     if (lat && lng) {
//       matchStage.location = {
//         $near: {
//           $geometry: {
//             type: 'Point',
//             coordinates: [parseFloat(lng), parseFloat(lat)]
//           },
//           $maxDistance: parseInt(radius)
//         }
//       };
//     }

//     const cuisines = await Restaurant.aggregate([
//       { $match: matchStage },
//       { $unwind: '$cuisine' },
//       {
//         $group: {
//           _id: '$cuisine',
//           count: { $sum: 1 },
//           avgRating: { $avg: '$rating' }
//         }
//       },
//       { $sort: { count: -1, avgRating: -1 } },
//       { $limit: 10 }
//     ]);

//     const formattedCuisines = cuisines.map(cuisine => ({
//       name: cuisine._id,
//       count: cuisine.count,
//       avgRating: Math.round(cuisine.avgRating * 10) / 10
//     }));

//     res.status(200).json({
//       success: true,
//       data: {
//         cuisines: formattedCuisines
//       }
//     });
//   } catch (error) {
//     console.error('Get popular cuisines error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching popular cuisines'
//     });
//   }
// };

// // @desc    Search restaurants
// // @route   GET /api/restaurants/search
// // @access  Public
// exports.searchRestaurants = async (req, res) => {
//   try {
//     const { q, lat, lng, radius = 5000, limit = 10 } = req.query;

//     if (!q) {
//       return res.status(400).json({
//         success: false,
//         message: 'Search query is required'
//       });
//     }

//     let query = {
//       isActive: true,
//       $or: [
//         { name: { $regex: q, $options: 'i' } },
//         { cuisine: { $in: [new RegExp(q, 'i')] } },
//         { description: { $regex: q, $options: 'i' } }
//       ]
//     };

//     // Location-based filtering
//     if (lat && lng) {
//       query.location = {
//         $near: {
//           $geometry: {
//             type: 'Point',
//             coordinates: [parseFloat(lng), parseFloat(lat)]
//           },
//           $maxDistance: parseInt(radius)
//         }
//       };
//     }

//     const restaurants = await Restaurant.find(query)
//       .sort({ rating: -1 })
//       .limit(parseInt(limit));

//     res.status(200).json({
//       success: true,
//       count: restaurants.length,
//       data: {
//         restaurants: restaurants.map(restaurant => restaurant.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Search restaurants error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error searching restaurants'
//     });
//   }
// };

// // @desc    Toggle restaurant favorite
// // @route   POST /api/restaurants/:id/favorite
// // @access  Private
// exports.toggleFavorite = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.id);

//     if (!restaurant || !restaurant.isActive) {
//       return res.status(404).json({
//         success: false,
//         message: 'Restaurant not found'
//       });
//     }

//     const user = await User.findById(req.user.id);
//     const isFavorited = user.favorites.includes(restaurant._id);

//     if (isFavorited) {
//       // Remove from favorites
//       user.favorites = user.favorites.filter(
//         favId => favId.toString() !== restaurant._id.toString()
//       );
//     } else {
//       // Add to favorites
//       user.favorites.push(restaurant._id);
//     }

//     await user.save();

//     res.status(200).json({
//       success: true,
//       data: {
//         isFavorited: !isFavorited,
//         favoritesCount: user.favorites.length
//       },
//       message: !isFavorited ? 'Restaurant added to favorites' : 'Restaurant removed from favorites'
//     });
//   } catch (error) {
//     console.error('Toggle favorite error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error toggling favorite'
//     });
//   }
// };

// // @desc    Get user's favorite restaurants
// // @route   GET /api/restaurants/favorites
// // @access  Private
// exports.getFavoriteRestaurants = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).populate('favorites');

//     res.status(200).json({
//       success: true,
//       count: user.favorites.length,
//       data: {
//         restaurants: user.favorites.map(restaurant => restaurant.formattedInfo)
//       }
//     });
//   } catch (error) {
//     console.error('Get favorite restaurants error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching favorite restaurants'
//     });
//   }
// };

// // @desc    Update restaurant status
// // @route   PATCH /api/restaurants/:id/status
// // @access  Private (Restaurant Owner, Admin)
// exports.updateRestaurantStatus = async (req, res) => {
//   try {
//     const { isOpen } = req.body;

//     const restaurant = await Restaurant.findById(req.params.id);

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
//         message: 'Not authorized to update this restaurant'
//       });
//     }

//     restaurant.isOpen = isOpen;
//     await restaurant.save();

//     res.status(200).json({
//       success: true,
//       data: {
//         restaurant: restaurant.formattedInfo
//       },
//       message: `Restaurant ${isOpen ? 'opened' : 'closed'} successfully`
//     });
//   } catch (error) {
//     console.error('Update restaurant status error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating restaurant status'
//     });
//   }
// };


const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const Review = require('../models/Review');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

// Helper function to delete files
const deleteFiles = (filePaths) => {
  filePaths.forEach(filePath => {
    const fullPath = path.join(__dirname, '../uploads', filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log(`🗑️ Deleted file: ${fullPath}`);
    }
  });
};

// ✅ COMMON HELPER: always return object with _id + formattedInfo
const formatRestaurant = (restaurant) => {
  if (!restaurant) return null;

  // formattedInfo agar model me defined hai to use, warna pure object
  const base = restaurant.formattedInfo || restaurant.toObject();

  return {
    _id: restaurant._id || base._id, // ✅ always ensure _id
    ...base,
  };
};

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
exports.getRestaurants = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      cuisine,
      rating,
      deliveryTime,
      minOrder,
      search,
      sortBy = 'rating',
      lat,
      lng,
      radius = 5000,
      isOpen
    } = req.query;

    console.log('🔵 GET RESTAURANTS - Query parameters:', req.query);

    // Build query
    let query = { isActive: true };

    // Search by name or cuisine
    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { cuisine: { $in: [new RegExp(search, 'i')] } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by cuisine - handle both string and array formats
    if (cuisine) {
      if (Array.isArray(cuisine)) {
        query.cuisine = { $in: cuisine };
      } else {
        query.cuisine = { $in: [cuisine] };
      }
    }

    // Filter by rating - handle both string and number
    if (rating && rating !== '0') {
      query.rating = { $gte: parseFloat(rating) };
    }

    // Filter by delivery time - handle max delivery time
    if (deliveryTime && deliveryTime !== '') {
      query['deliveryTime.max'] = { $lte: parseInt(deliveryTime) };
    }

    // Filter by minimum order amount
    if (minOrder && minOrder !== '0') {
      query.minOrderAmount = { $lte: parseFloat(minOrder) };
    }

    // Filter by open status - handle string 'true'/'false'
    if (isOpen !== undefined && isOpen !== '') {
      query.isOpen = isOpen === 'true';
    }

    // Location-based filtering
    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    console.log('📋 Final query:', JSON.stringify(query, null, 2));

    // Sort options
    let sortOptions = {};
    switch (sortBy) {
      case 'rating':
        sortOptions = { rating: -1, totalRatings: -1 };
        break;
      case 'deliveryTime':
        sortOptions = { 'deliveryTime.min': 1 };
        break;
      case 'deliveryCharge':
        sortOptions = { deliveryCharge: 1 };
        break;
      case 'minOrder':
        sortOptions = { minOrderAmount: 1 };
        break;
      case 'name':
        sortOptions = { name: 1 };
        break;
      default:
        sortOptions = { rating: -1, totalRatings: -1 };
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    
    const restaurants = await Restaurant.find(query)
      .populate('owner', 'name email phone')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Restaurant.countDocuments(query);

    console.log(`✅ Found ${restaurants.length} restaurants out of ${total} total`);

    const formattedRestaurants = restaurants.map(formatRestaurant);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      // ✅ For frontend: response.data.restaurants
      restaurants: formattedRestaurants,
      // ✅ For old code (if any): response.data.data.restaurants
      data: {
        restaurants: formattedRestaurants
      }
    });
  } catch (error) {
    console.error('💥 Get restaurants error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurants',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Public
exports.getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id)
      .populate('owner', 'name email phone');

    if (!restaurant || !restaurant.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    const formatted = formatRestaurant(restaurant);

    res.status(200).json({
      success: true,
      restaurant: formatted,          // ✅ response.data.restaurant
      data: {
        restaurant: formatted         // fallback
      }
    });
  } catch (error) {
    console.error('Get restaurant error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurant'
    });
  }
};

// @desc    Get restaurant menu
// @route   GET /api/restaurants/:id/menu
// @access  Public
exports.getRestaurantMenu = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant || !restaurant.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Get all available food items for this restaurant
    const foods = await Food.find({
      restaurant: req.params.id,
      isAvailable: true
    }).sort({ category: 1, order: 1, name: 1 });

    // Group by category
    const menuByCategory = foods.reduce((acc, food) => {
      const category = food.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(food.formattedInfo || food.toObject());
      return acc;
    }, {});

    const restaurantInfo = {
      id: restaurant._id,
      name: restaurant.name,
      isOpen: restaurant.isCurrentlyOpen ? restaurant.isCurrentlyOpen() : restaurant.isOpen
    };

    res.status(200).json({
      success: true,
      restaurant: restaurantInfo,   // ✅ direct access
      menu: menuByCategory,
      data: {
        restaurant: restaurantInfo,
        menu: menuByCategory
      }
    });
  } catch (error) {
    console.error('Get restaurant menu error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurant menu'
    });
  }
};

// @desc    Create restaurant
// @route   POST /api/restaurants
// @access  Private (Restaurant Owner, Admin)
exports.createRestaurant = async (req, res) => {
  const cleanup = () => {
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.path && fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
          console.log(`🗑️ Cleaned up file: ${file.path}`);
        }
      });
    }
  };

  try {
    console.log('🔵 CREATE RESTAURANT - Request received');
    console.log('📦 Request body:', req.body);
    console.log('📦 Request files:', req.files);
    console.log('👤 User:', req.user);

    // Check if user is authenticated
    if (!req.user) {
      console.log('❌ No user found in request');
      cleanup();
      return res.status(401).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Parse form data and handle cuisine array properly
    const restaurantData = {
      name: req.body.name,
      description: req.body.description,
      cuisine: Array.isArray(req.body.cuisine)
        ? req.body.cuisine
        : (typeof req.body.cuisine === 'string' && req.body.cuisine.trim() !== ''
            ? [req.body.cuisine]
            : []),
      address: {
        street: req.body['address[street]'] || req.body.street,
        city: req.body['address[city]'] || req.body.city,
        state: req.body['address[state]'] || req.body.state,
        pincode: req.body['address[pincode]'] || req.body.pincode,
        location: {
          type: 'Point',
          coordinates: [0, 0] // Default coordinates
        }
      },
      contact: {
        phone: req.body['contact[phone]'] || req.body.phone,
        email: req.body['contact[email]'] || req.body.email
      },
      openingHours: {
        open: req.body['openingHours[open]'] || req.body.openTime || '09:00',
        close: req.body['openingHours[close]'] || req.body.closeTime || '23:00'
      },
      deliveryTime: {
        min: parseInt(req.body['deliveryTime[min]'] || req.body.minDeliveryTime || 30),
        max: parseInt(req.body['deliveryTime[max]'] || req.body.maxDeliveryTime || 45)
      },
      deliveryCharge: parseFloat(req.body.deliveryCharge || 0),
      minOrderAmount: parseFloat(req.body.minOrderAmount || 0),
      isOpen: req.body.isOpen === 'true' || req.body.isOpen === true,
      isActive: req.body.isActive === 'true' || req.body.isActive === true,
      features: {
        pureVeg: req.body['features[pureVeg]'] === 'true' || req.body.pureVeg === 'true',
        offersDelivery: req.body['features[offersDelivery]'] === 'true' || req.body.offersDelivery === 'true',
        offersTakeaway: req.body['features[offersTakeaway]'] === 'true' || req.body.offersTakeaway === 'true',
        hasParking: req.body['features[hasParking]'] === 'true' || req.body.hasParking === 'true',
        hasWifi: req.body['features[hasWifi]'] === 'true' || req.body.hasWifi === 'true'
      },
      owner: req.user.id
    };

    // Process uploaded files
    if (req.files && req.files.length > 0) {
      restaurantData.images = req.files.map(file => ({
        public_id: file.filename,
        url: `/uploads/restaurants/${file.filename}`,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype
      }));
    } else {
      restaurantData.images = [];
    }

    console.log('🚀 Final restaurant data:', JSON.stringify(restaurantData, null, 2));

    // Simple validation
    const validationErrors = [];

    if (!restaurantData.name || !restaurantData.name.trim()) {
      validationErrors.push({ field: 'name', message: 'Restaurant name is required' });
    }

    if (!restaurantData.description || !restaurantData.description.trim()) {
      validationErrors.push({ field: 'description', message: 'Restaurant description is required' });
    }

    if (!restaurantData.cuisine || restaurantData.cuisine.length === 0) {
      validationErrors.push({ field: 'cuisine', message: 'At least one cuisine type is required' });
    }

    if (!restaurantData.address.street || !restaurantData.address.street.trim()) {
      validationErrors.push({ field: 'address.street', message: 'Street address is required' });
    }

    if (!restaurantData.address.city || !restaurantData.address.city.trim()) {
      validationErrors.push({ field: 'address.city', message: 'City is required' });
    }

    if (!restaurantData.address.state || !restaurantData.address.state.trim()) {
      validationErrors.push({ field: 'address.state', message: 'State is required' });
    }

    if (!restaurantData.address.pincode || !restaurantData.address.pincode.trim()) {
      validationErrors.push({ field: 'address.pincode', message: 'Pincode is required' });
    }

    if (!restaurantData.contact.phone || !restaurantData.contact.phone.trim()) {
      validationErrors.push({ field: 'contact.phone', message: 'Phone number is required' });
    }

    if (!restaurantData.contact.email || !restaurantData.contact.email.trim()) {
      validationErrors.push({ field: 'contact.email', message: 'Email is required' });
    }

    if (validationErrors.length > 0) {
      console.log('❌ Validation errors:', validationErrors);
      cleanup();
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    console.log('🎯 Creating restaurant with data:', {
      name: restaurantData.name,
      cuisine: restaurantData.cuisine,
      cuisineType: typeof restaurantData.cuisine,
      isArray: Array.isArray(restaurantData.cuisine)
    });

    const restaurant = await Restaurant.create(restaurantData);
    
    console.log('✅ Restaurant created successfully:', restaurant._id);

    await restaurant.populate('owner', 'name email phone');

    const formatted = formatRestaurant(restaurant);

    res.status(201).json({
      success: true,
      restaurant: formatted,            // ✅ response.data.restaurant
      data: {
        restaurant: formatted
      },
      message: 'Restaurant created successfully'
    });

  } catch (error) {
    console.error('💥 CREATE RESTAURANT ERROR:', error);
    
    cleanup();

    if (error.name === 'ValidationError') {
      const mongooseErrors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: mongooseErrors
      });
    }

    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `Restaurant with this ${field} already exists`,
        errors: [{ field, message: `${field} already exists` }]
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating restaurant',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Update restaurant
// @route   PUT /api/restaurants/:id
// @access  Private (Restaurant Owner, Admin)
exports.updateRestaurant = async (req, res) => {
  const cleanup = () => {
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.path && fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
          console.log(`🗑️ Cleaned up file: ${file.path}`);
        }
      });
    }
  };

  try {
    let restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      cleanup();
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Check ownership (unless admin)
    if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      cleanup();
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this restaurant'
      });
    }

    // Handle cuisine data properly
    if (req.body.cuisine && typeof req.body.cuisine === 'string') {
      req.body.cuisine = [req.body.cuisine];
    }

    // Handle image upload for new images
    if (req.files && req.files.length > 0) {
      console.log('📸 Adding new images to restaurant');
      
      const newImages = req.files.map(file => ({
        public_id: file.filename,
        url: `/uploads/restaurants/${file.filename}`,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype
      }));
      
      req.body.images = [...restaurant.images, ...newImages];
    } else {
      req.body.images = restaurant.images;
    }

    restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('owner', 'name email phone');

    const formatted = formatRestaurant(restaurant);

    res.status(200).json({
      success: true,
      restaurant: formatted,          // ✅ response.data.restaurant
      data: {
        restaurant: formatted
      },
      message: 'Restaurant updated successfully'
    });
  } catch (error) {
    console.error('Update restaurant error:', error);
    cleanup();
    res.status(500).json({
      success: false,
      message: 'Error updating restaurant'
    });
  }
};

// // @desc    Delete restaurant (soft delete)
// // @route   DELETE /api/restaurants/:id
// // @access  Private (Restaurant Owner, Admin)
// exports.deleteRestaurant = async (req, res) => {
//   try {
//     const restaurant = await Restaurant.findById(req.params.id);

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
//         message: 'Not authorized to delete this restaurant'
//       });
//     }

//     // Delete images from file system
//     if (restaurant.images && restaurant.images.length > 0) {
//       const filePaths = restaurant.images.map(img => 
//         path.join('restaurants', img.public_id)
//       );
//       deleteFiles(filePaths);
//     }

//     restaurant.isActive = false;
//     await restaurant.save();

//     res.status(200).json({
//       success: true,
//       message: 'Restaurant deleted successfully'
//     });
//   } catch (error) {
//     console.error('Delete restaurant error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error deleting restaurant'
//     });
//   }
// };


// @desc    Delete restaurant (soft delete + safe image delete)
// @route   DELETE /api/restaurants/:id
// @access  Private (Restaurant Owner, Admin)
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Ownership check
    if (restaurant.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this restaurant'
      });
    }

    console.log("🗂 Stored Images:", restaurant.images);

    // SAFE DELETE IMAGES (auto-detect correct file name)
    if (restaurant.images && restaurant.images.length > 0) {
      restaurant.images.forEach(img => {
        try {
          // Extract filename safely (even if public_id contains full path)
          const filename = path.basename(img.public_id);

          const fullPath = path.join(__dirname, "../uploads/restaurants", filename);

          if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
            console.log("🗑 Deleted:", fullPath);
          } else {
            console.log("⚠ File not found:", fullPath);
          }

        } catch (err) {
          console.log("⚠ Image delete error:", err.message);
        }
      });
    }

    // Soft delete
    restaurant.isActive = false;
    await restaurant.save();

    return res.status(200).json({
      success: true,
      message: "Restaurant deleted successfully"
    });

  } catch (error) {
    console.error("❌ Delete restaurant error:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting restaurant",
      error: error.message
    });
  }
};


// @desc    Get featured restaurants
// @route   GET /api/restaurants/featured
// @access  Public
exports.getFeaturedRestaurants = async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;

    let query = { 
      isActive: true, 
      isOpen: true,
      rating: { $gte: 4.0 },
      totalRatings: { $gte: 50 }
    };

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    const restaurants = await Restaurant.find(query)
      .sort({ rating: -1, totalRatings: -1 })
      .limit(8);

    const formattedRestaurants = restaurants.map(formatRestaurant);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      restaurants: formattedRestaurants,       // ✅ response.data.restaurants
      data: {
        restaurants: formattedRestaurants
      }
    });
  } catch (error) {
    console.error('Get featured restaurants error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching featured restaurants'
    });
  }
};

// @desc    Get popular cuisines
// @route   GET /api/restaurants/cuisines
// @access  Public
exports.getPopularCuisines = async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;

    let matchStage = { isActive: true, isOpen: true };

    if (lat && lng) {
      matchStage.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    const cuisines = await Restaurant.aggregate([
      { $match: matchStage },
      { $unwind: '$cuisine' },
      {
        $group: {
          _id: '$cuisine',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { count: -1, avgRating: -1 } },
      { $limit: 10 }
    ]);

    const formattedCuisines = cuisines.map(cuisine => ({
      name: cuisine._id,
      count: cuisine.count,
      avgRating: Math.round(cuisine.avgRating * 10) / 10
    }));

    res.status(200).json({
      success: true,
      cuisines: formattedCuisines,        // ✅ response.data.cuisines
      data: {
        cuisines: formattedCuisines
      }
    });
  } catch (error) {
    console.error('Get popular cuisines error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching popular cuisines'
    });
  }
};

// @desc    Search restaurants
// @route   GET /api/restaurants/search
// @access  Public
exports.searchRestaurants = async (req, res) => {
  try {
    const { q, lat, lng, radius = 5000, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    let query = {
      isActive: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { cuisine: { $in: [new RegExp(q, 'i')] } },
        { description: { $regex: q, $options: 'i' } }
      ]
    };

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    const restaurants = await Restaurant.find(query)
      .sort({ rating: -1 })
      .limit(parseInt(limit));

    const formattedRestaurants = restaurants.map(formatRestaurant);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      restaurants: formattedRestaurants,     // ✅ response.data.restaurants
      data: {
        restaurants: formattedRestaurants
      }
    });
  } catch (error) {
    console.error('Search restaurants error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching restaurants'
    });
  }
};

// @desc    Toggle restaurant favorite
// @route   POST /api/restaurants/:id/favorite
// @access  Private
exports.toggleFavorite = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant || !restaurant.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    const user = await User.findById(req.user.id);
    const isFavorited = user.favorites.includes(restaurant._id);

    if (isFavorited) {
      user.favorites = user.favorites.filter(
        favId => favId.toString() !== restaurant._id.toString()
      );
    } else {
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

// @desc    Get user's favorite restaurants
// @route   GET /api/restaurants/favorites
// @access  Private
exports.getFavoriteRestaurants = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');

    const formattedRestaurants = user.favorites.map(formatRestaurant);

    res.status(200).json({
      success: true,
      count: formattedRestaurants.length,
      restaurants: formattedRestaurants,    // ✅ response.data.restaurants
      data: {
        restaurants: formattedRestaurants
      }
    });
  } catch (error) {
    console.error('Get favorite restaurants error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching favorite restaurants'
    });
  }
};

// @desc    Update restaurant status
// @route   PATCH /api/restaurants/:id/status
// @access  Private (Restaurant Owner, Admin)
exports.updateRestaurantStatus = async (req, res) => {
  try {
    const { isOpen } = req.body;

    const restaurant = await Restaurant.findById(req.params.id);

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
        message: 'Not authorized to update this restaurant'
      });
    }

    restaurant.isOpen = isOpen;
    await restaurant.save();

    const formatted = formatRestaurant(restaurant);

    res.status(200).json({
      success: true,
      restaurant: formatted,           // ✅ response.data.restaurant
      data: {
        restaurant: formatted
      },
      message: `Restaurant ${isOpen ? 'opened' : 'closed'} successfully`
    });
  } catch (error) {
    console.error('Update restaurant status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating restaurant status'
    });
  }
};
