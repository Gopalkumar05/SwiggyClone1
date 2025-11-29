// import { apiService } from './api';

// export const foodService = {
//   // Get all food items for a restaurant
//   getFoods: async (restaurantId, filters = {}) => {
//     const { category, isAvailable = 'true', sortBy = 'order' } = filters;
    
//     const params = {
//       category,
//       isAvailable,
//       sortBy,
//     };

//     // Remove undefined parameters
//     Object.keys(params).forEach(key => {
//       if (params[key] === undefined || params[key] === '') {
//         delete params[key];
//       }
//     });

//     const response = await apiService.get(`/restaurants/${restaurantId}/foods`, params);
//     return response.data;
//   },

//   // Get single food item
//   getFood: async (foodId) => {
//     const response = await apiService.get(`/foods/${foodId}`);
//     return response.data;
//   },

//   // Create food item
//   createFood: async (restaurantId, foodData) => {
//     const formData = new FormData();
    
//     // Append basic form data
//     Object.keys(foodData).forEach(key => {
//       if (key === 'images') {
//         // Handle images separately
//         foodData.images.forEach(image => {
//           formData.append('images', image);
//         });
//       } else if (key === 'nutrition' || key === 'addons') {
//         // Stringify objects
//         formData.append(key, JSON.stringify(foodData[key]));
//       } else if (Array.isArray(foodData[key])) {
//         // Handle arrays
//         foodData[key].forEach(item => {
//           formData.append(`${key}[]`, item);
//         });
//       } else {
//         formData.append(key, foodData[key]);
//       }
//     });

//     const response = await apiService.upload(
//       `/restaurants/${restaurantId}/foods`,
//       formData
//     );
//     return response.data;
//   },

//   // Update food item
//   updateFood: async (foodId, foodData) => {
//     const formData = new FormData();
    
//     // Append basic form data
//     Object.keys(foodData).forEach(key => {
//       if (key === 'images') {
//         // Handle images separately
//         foodData.images.forEach(image => {
//           if (image instanceof File) {
//             formData.append('images', image);
//           }
//         });
//       } else if (key === 'nutrition' || key === 'addons') {
//         // Stringify objects
//         formData.append(key, JSON.stringify(foodData[key]));
//       } else if (Array.isArray(foodData[key])) {
//         // Handle arrays
//         foodData[key].forEach(item => {
//           formData.append(`${key}[]`, item);
//         });
//       } else {
//         formData.append(key, foodData[key]);
//       }
//     });

//     const response = await apiService.upload(
//       `/foods/${foodId}`,
//       formData
//     );
//     return response.data;
//   },

//   // Delete food item
//   deleteFood: async (foodId) => {
//     const response = await apiService.delete(`/foods/${foodId}`);
//     return response.data;
//   },

//   // Get popular food items
//   getPopularFoods: async (limit = 10, restaurantId = null) => {
//     const params = { limit };
//     if (restaurantId) {
//       params.restaurantId = restaurantId;
//     }
    
//     const response = await apiService.get('/foods/popular', params);
//     return response.data;
//   },

//   // Search food items
//   searchFoods: async (query, filters = {}) => {
//     const { restaurantId, category, limit = 10 } = filters;
    
//     const params = {
//       q: query,
//       restaurantId,
//       category,
//       limit,
//     };

//     const response = await apiService.get('/foods/search', params);
//     return response.data;
//   },

//   // Get food categories for a restaurant
//   getFoodCategories: async (restaurantId) => {
//     const response = await apiService.get(`/restaurants/${restaurantId}/categories`);
//     return response.data;
//   },

//   // Update food availability
//   updateFoodAvailability: async (foodId, isAvailable) => {
//     const response = await apiService.patch(`/foods/${foodId}/availability`, {
//       isAvailable,
//     });
//     return response.data;
//   },

//   // Update food rating
//   updateFoodRating: async (foodId, rating) => {
//     const response = await apiService.patch(`/foods/${foodId}/rating`, {
//       rating,
//     });
//     return response.data;
//   },

//   // Get foods by multiple IDs
//   getFoodsByIds: async (foodIds) => {
//     const response = await apiService.post('/foods/by-ids', {
//       foodIds,
//     });
//     return response.data;
//   },

//   // Increment food order count
//   incrementOrderCount: async (foodId) => {
//     const response = await apiService.patch(`/foods/${foodId}/increment-orders`);
//     return response.data;
//   },
// };

// import { apiService } from './api';

// export const foodService = {
//   // Get all food items for a restaurant
//   getFoods: async (restaurantId, filters = {}) => {
//     const { category, isAvailable = 'true', sortBy = 'order' } = filters;
    
//     const params = new URLSearchParams();
    
//     if (category) params.append('category', category);
//     if (isAvailable) params.append('isAvailable', isAvailable);
//     if (sortBy) params.append('sortBy', sortBy);

//     const response = await apiService.get(`/restaurants/${restaurantId}/foods?${params}`);
//     return response.data;
//   },

//   // Get single food item
//   getFood: async (foodId) => {
//     const response = await apiService.get(`/foods/${foodId}`);
//     return response.data;
//   },

//   // Create food item - FIXED VERSION
//   createFood: async (restaurantId, foodData) => {
//     console.log('🔧 Creating food for restaurant:', restaurantId);
//     console.log('📦 Food data:', foodData);
    
//     const formData = new FormData();
    
//     // Append basic form data
//     Object.keys(foodData).forEach(key => {
//       if (key === 'images') {
//         // Handle images
//         if (foodData.images && foodData.images.length > 0) {
//           foodData.images.forEach(image => {
//             if (image instanceof File) {
//               formData.append('images', image);
//             } else if (image.url) {
//               // If it's an existing image object, you might want to handle it differently
//               console.log('Skipping existing image:', image);
//             }
//           });
//         }
//       } else if (key === 'nutrition') {
//         // Handle nutrition object
//         if (foodData.nutrition) {
//           Object.keys(foodData.nutrition).forEach(nutritionKey => {
//             if (foodData.nutrition[nutritionKey] !== '') {
//               formData.append(`nutrition[${nutritionKey}]`, foodData.nutrition[nutritionKey]);
//             }
//           });
//         }
//       } else if (key === 'addons' || key === 'ingredients' || key === 'allergens' || key === 'tags') {
//         // Handle arrays - append as JSON string
//         if (foodData[key] && Array.isArray(foodData[key]) && foodData[key].length > 0) {
//           formData.append(key, JSON.stringify(foodData[key]));
//         }
//       } else {
//         // Handle primitive values
//         if (foodData[key] !== null && foodData[key] !== undefined && foodData[key] !== '') {
//           formData.append(key, foodData[key]);
//         }
//       }
//     });

//     // Debug: Log FormData contents
//     console.log('📋 FormData contents:');
//     for (let [key, value] of formData.entries()) {
//       console.log(`${key}:`, value);
//     }

//     // Make sure restaurantId is valid
//     if (!restaurantId || restaurantId === 'undefined') {
//       throw new Error('Invalid restaurant ID');
//     }

//     const response = await apiService.upload(
//       `/restaurants/${restaurantId}/foods`,
//       formData
//     );
//     return response.data;
//   },

//   // Update food item - FIXED VERSION
//   updateFood: async (foodId, foodData) => {
//     const formData = new FormData();
    
//     // Append basic form data
//     Object.keys(foodData).forEach(key => {
//       if (key === 'images') {
//         // Handle images
//         if (foodData.images && foodData.images.length > 0) {
//           foodData.images.forEach(image => {
//             if (image instanceof File) {
//               formData.append('images', image);
//             }
//           });
//         }
//       } else if (key === 'nutrition') {
//         // Handle nutrition object
//         if (foodData.nutrition) {
//           Object.keys(foodData.nutrition).forEach(nutritionKey => {
//             if (foodData.nutrition[nutritionKey] !== '') {
//               formData.append(`nutrition[${nutritionKey}]`, foodData.nutrition[nutritionKey]);
//             }
//           });
//         }
//       } else if (key === 'addons' || key === 'ingredients' || key === 'allergens' || key === 'tags') {
//         // Handle arrays
//         if (foodData[key] && Array.isArray(foodData[key]) && foodData[key].length > 0) {
//           formData.append(key, JSON.stringify(foodData[key]));
//         }
//       } else {
//         // Handle primitive values
//         if (foodData[key] !== null && foodData[key] !== undefined && foodData[key] !== '') {
//           formData.append(key, foodData[key]);
//         }
//       }
//     });

//     const response = await apiService.upload(
//       `/foods/${foodId}`,
//       formData,
//       'PUT'
//     );
//     return response.data;
//   },

//   // Delete food item
//   deleteFood: async (foodId) => {
//     const response = await apiService.delete(`/foods/${foodId}`);
//     return response.data;
//   },

//   // Get popular food items
//   getPopularFoods: async (limit = 10, restaurantId = null) => {
//     const params = new URLSearchParams();
//     params.append('limit', limit.toString());
//     if (restaurantId) {
//       params.append('restaurantId', restaurantId);
//     }
    
//     const response = await apiService.get(`/foods/popular?${params}`);
//     return response.data;
//   },

//   // Search food items
//   searchFoods: async (query, filters = {}) => {
//     const { restaurantId, category, limit = 10 } = filters;
    
//     const params = new URLSearchParams();
//     params.append('q', query);
//     params.append('limit', limit.toString());
    
//     if (restaurantId) params.append('restaurantId', restaurantId);
//     if (category) params.append('category', category);

//     const response = await apiService.get(`/foods/search?${params}`);
//     return response.data;
//   },

//   // Get food categories for a restaurant
//   getFoodCategories: async (restaurantId) => {
//     const response = await apiService.get(`/restaurants/${restaurantId}/categories`);
//     return response.data;
//   },

//   // Update food availability
//   updateFoodAvailability: async (foodId, isAvailable) => {
//     const response = await apiService.patch(`/foods/${foodId}/availability`, {
//       isAvailable,
//     });
//     return response.data;
//   }
// };


// services/foodService.js


import { apiService } from './api';

export const foodService = {
  // Get all food items for a restaurant
  getFoods: async (restaurantId, filters = {}) => {
    const { category, isAvailable = 'true', sortBy = 'order' } = filters;
    
    const params = new URLSearchParams();
    
    if (category) params.append('category', category);
    if (isAvailable) params.append('isAvailable', isAvailable);
    if (sortBy) params.append('sortBy', sortBy);

    const response = await apiService.get(`/restaurants/${restaurantId}/foods?${params}`);
    return response.data;
  },

  // Get single food item
  getFood: async (foodId) => {
    const response = await apiService.get(`/foods/${foodId}`);
    return response.data;
  },

  // Create food item
  createFood: async (restaurantId, foodData) => {
    console.log('🔧 Creating food for restaurant:', restaurantId);
    console.log('📦 Food data:', foodData);
    
    const formData = new FormData();
    
    // Validate restaurantId
    if (!restaurantId || restaurantId === 'undefined') {
      throw new Error('Valid restaurant ID is required');
    }

    // Append basic fields
    const fields = [
      'name', 'description', 'price', 'category', 'preparationTime',
      'isAvailable', 'isVegetarian', 'isVegan', 'isGlutenFree'
    ];

    fields.forEach(field => {
      if (foodData[field] !== undefined && foodData[field] !== null) {
        formData.append(field, foodData[field]);
      }
    });

    // Handle arrays
    const arrayFields = ['ingredients', 'allergens', 'tags', 'addons'];
    arrayFields.forEach(field => {
      if (foodData[field] && Array.isArray(foodData[field])) {
        foodData[field].forEach(item => {
          formData.append(field, item);
        });
      }
    });

    // Handle nutrition
    if (foodData.nutrition) {
      Object.keys(foodData.nutrition).forEach(key => {
        if (foodData.nutrition[key] !== undefined && foodData.nutrition[key] !== '') {
          formData.append(`nutrition[${key}]`, foodData.nutrition[key]);
        }
      });
    }

    // Handle images
    if (foodData.images && Array.isArray(foodData.images)) {
      foodData.images.forEach(image => {
        if (image instanceof File) {
          formData.append('images', image);
        }
      });
    }

    const response = await apiService.upload(
      `/restaurants/${restaurantId}/foods`,
      formData
    );
    return response.data;
  },

  // Update food item
  updateFood: async (foodId, foodData) => {
    const formData = new FormData();
    
    // Append basic fields
    const fields = [
      'name', 'description', 'price', 'category', 'preparationTime',
      'isAvailable', 'isVegetarian', 'isVegan', 'isGlutenFree'
    ];

    fields.forEach(field => {
      if (foodData[field] !== undefined && foodData[field] !== null) {
        formData.append(field, foodData[field]);
      }
    });

    // Handle arrays
    const arrayFields = ['ingredients', 'allergens', 'tags', 'addons'];
    arrayFields.forEach(field => {
      if (foodData[field] && Array.isArray(foodData[field])) {
        // Clear existing array first
        formData.append(field, '[]');
        foodData[field].forEach(item => {
          formData.append(field, item);
        });
      }
    });

    // Handle nutrition
    if (foodData.nutrition) {
      Object.keys(foodData.nutrition).forEach(key => {
        if (foodData.nutrition[key] !== undefined && foodData.nutrition[key] !== '') {
          formData.append(`nutrition[${key}]`, foodData.nutrition[key]);
        }
      });
    }

    // Handle images
    if (foodData.images && Array.isArray(foodData.images)) {
      foodData.images.forEach(image => {
        if (image instanceof File) {
          formData.append('images', image);
        }
      });
    }

    const response = await apiService.upload(
      `/foods/${foodId}`,
      formData,
      'PUT'
    );
    return response.data;
  },

  // Delete food item
  deleteFood: async (foodId) => {
    const response = await apiService.delete(`/foods/${foodId}`);
    return response.data;
  },

  // Get popular food items
  getPopularFoods: async (limit = 10, restaurantId = null) => {
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    if (restaurantId) {
      params.append('restaurantId', restaurantId);
    }
    
    const response = await apiService.get(`/foods/popular?${params}`);
    return response.data;
  },

  // Search food items
  searchFoods: async (query, filters = {}) => {
    const { restaurantId, category, limit = 10 } = filters;
    
    const params = new URLSearchParams();
    params.append('q', query);
    params.append('limit', limit.toString());
    
    if (restaurantId) params.append('restaurantId', restaurantId);
    if (category) params.append('category', category);

    const response = await apiService.get(`/foods/search?${params}`);
    return response.data;
  },

  // Get food categories for a restaurant
  getFoodCategories: async (restaurantId) => {
    const response = await apiService.get(`/restaurants/${restaurantId}/categories`);
    return response.data;
  },

  // Update food availability
  updateFoodAvailability: async (foodId, isAvailable) => {
    const response = await apiService.patch(`/foods/${foodId}/availability`, {
      isAvailable,
    });
    return response.data;
  }
};