

// import { apiService } from './api';

// class RestaurantService {
//   // Create new restaurant with file upload support
//   // RestaurantService.js - createRestaurant function ko update karein
// createRestaurant = async (restaurantData, images = []) => {
//   try {
//     console.log('📤 Creating restaurant with data:', restaurantData);
    
//     const formData = new FormData();
    
//     // Append simple field names
//     formData.append('name', restaurantData.name);
//     formData.append('description', restaurantData.description);
    
//     // ✅ FIX: Cuisine ko PROPERLY array format mein bhejna
//     if (restaurantData.cuisine && Array.isArray(restaurantData.cuisine)) {
//       // Agar array hai toh har cuisine ko alag-alag append karein
//       restaurantData.cuisine.forEach(cuisine => {
//         if (cuisine && cuisine.trim() !== '') {
//           formData.append('cuisine', cuisine.trim());
//         }
//       });
//     } else if (restaurantData.cuisine && typeof restaurantData.cuisine === 'string') {
//       // Agar string hai toh usko array mein convert karke append karein
//       const cuisines = restaurantData.cuisine.split(',').map(c => c.trim()).filter(c => c !== '');
//       cuisines.forEach(cuisine => {
//         formData.append('cuisine', cuisine);
//       });
//     } else {
//       // Default empty array
//       formData.append('cuisine', '');
//     }
    
//     // ✅ FIX: Address with proper validation
//     formData.append('street', restaurantData.address?.street || '');
//     formData.append('city', restaurantData.address?.city || '');
//     formData.append('state', restaurantData.address?.state || '');
//     formData.append('pincode', restaurantData.address?.pincode || '');
    
//     // ✅ FIX: Contact with proper validation
//     formData.append('phone', restaurantData.contact?.phone || '');
//     formData.append('email', restaurantData.contact?.email || '');
    
//     // Append opening hours
//     formData.append('openTime', restaurantData.openingHours?.open || '09:00');
//     formData.append('closeTime', restaurantData.openingHours?.close || '23:00');
    
//     // Append delivery settings
//     formData.append('minDeliveryTime', restaurantData.deliveryTime?.min?.toString() || '30');
//     formData.append('maxDeliveryTime', restaurantData.deliveryTime?.max?.toString() || '45');
//     formData.append('deliveryCharge', restaurantData.deliveryCharge?.toString() || '0');
//     formData.append('minOrderAmount', restaurantData.minOrderAmount?.toString() || '0');
    
//     // Append boolean fields
//     formData.append('isOpen', (restaurantData.isOpen !== undefined ? restaurantData.isOpen : true).toString());
//     formData.append('isActive', (restaurantData.isActive !== undefined ? restaurantData.isActive : true).toString());
    
//     // Append features as simple fields
//     formData.append('pureVeg', (restaurantData.features?.pureVeg || false).toString());
//     formData.append('offersDelivery', (restaurantData.features?.offersDelivery || true).toString());
//     formData.append('offersTakeaway', (restaurantData.features?.offersTakeaway || false).toString());
//     formData.append('hasParking', (restaurantData.features?.hasParking || false).toString());
//     formData.append('hasWifi', (restaurantData.features?.hasWifi || false).toString());
    
//     // Append images
//     if (images && images.length > 0) {
//       images.forEach(image => {
//         if (image instanceof File) {
//           formData.append('images', image);
//         }
//       });
//     }

//     console.log('📦 FormData entries:');
//     for (let [key, value] of formData.entries()) {
//       if (value instanceof File) {
//         console.log(`  ${key}:`, { name: value.name, type: value.type, size: value.size });
//       } else {
//         console.log(`  ${key}:`, value);
//       }
//     }

//     const response = await apiService.upload('/restaurants', formData);
    
//     console.log('✅ Restaurant created successfully:', response.data);
//     return response;
//   } catch (error) {
//     console.error('❌ Error creating restaurant:', error);
    
//     if (error.response?.data) {
//       console.error('🔍 Backend validation errors:', error.response.data);
      
//       if (error.response.data.errors && Array.isArray(error.response.data.errors)) {
//         const errorMessages = error.response.data.errors.map(err => 
//           err.message || `${err.field}: ${err.message}`
//         ).join(', ');
//         throw new Error(errorMessages);
//       }
//     }
    
//     let errorMessage = 'Failed to create restaurant';
    
//     if (error.response?.data) {
//       const { message, errors, error: errorObj } = error.response.data;
      
//       console.error('📋 Detailed error response:', error.response.data);
      
//       if (errors && Array.isArray(errors)) {
//         errorMessage = errors.map(err => err.msg || err.message || `${err.param || err.field}: ${err.msg}`).join(', ');
//       } else if (message) {
//         errorMessage = message;
//       } else if (errorObj) {
//         errorMessage = errorObj;
//       } else if (typeof error.response.data === 'string') {
//         errorMessage = error.response.data;
//       }
//     } else if (error.message) {
//       errorMessage = error.message;
//     }
    
//     throw new Error(errorMessage);
//   }
// };
//   // Get restaurants with dynamic data from API
//   getRestaurants = async (filters = {}) => {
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
//       isOpen,
//       ...otherFilters
//     } = filters;

//     const params = {
//       page,
//       limit,
//       cuisine,
//       rating,
//       deliveryTime,
//       minOrder,
//       search,
//       sortBy,
//       lat,
//       lng,
//       radius,
//       isOpen,
//       ...otherFilters,
//     };

//     Object.keys(params).forEach(key => {
//       if (params[key] === undefined || params[key] === '') {
//         delete params[key];
//       }
//     });

//     const response = await apiService.get('/restaurants', params);
//     return response;
//   };

//   getFeaturedRestaurants = async (location = null) => {
//     const params = location ? { lat: location.latitude, lng: location.longitude } : {};
//     const response = await apiService.get('/restaurants/featured', params);
//     return response;
//   };

//   getPopularCuisines = async (location = null) => {
//     const params = location ? { lat: location.latitude, lng: location.longitude } : {};
//     const response = await apiService.get('/restaurants/cuisines', params);
//     return response;
//   };

//   getRestaurantById = async (restaurantId) => {
//     const response = await apiService.get(`/restaurants/${restaurantId}`);
//     return response;
//   };

//   getRestaurantMenu = async (restaurantId) => {
//     const response = await apiService.get(`/restaurants/${restaurantId}/menu`);
//     return response;
//   };

//   searchRestaurants = async (searchParams) => {
//     const response = await apiService.get('/restaurants/search', searchParams);
//     return response;
//   };

//   getRestaurantReviews = async (restaurantId, page = 1, limit = 10) => {
//     const response = await apiService.get(`/restaurants/${restaurantId}/reviews`, {
//       page,
//       limit,
//     });
//     return response;
//   };

//   addRestaurantReview = async (restaurantId, reviewData) => {
//     const response = await apiService.post(`/restaurants/${restaurantId}/reviews`, reviewData);
//     return response;
//   };

//   toggleFavorite = async (restaurantId) => {
//     const response = await apiService.post(`/restaurants/${restaurantId}/favorite`);
//     return response;
//   };

//   getFavoriteRestaurants = async () => {
//     const response = await apiService.get('/restaurants/favorites');
//     return response;
//   };

//   getRestaurantAnalytics = async (restaurantId, period = 'week') => {
//     const response = await apiService.get(`/restaurants/${restaurantId}/analytics`, {
//       period,
//     });
//     return response;
//   };

//   updateRestaurant = async (restaurantId, restaurantData) => {
//     const response = await apiService.put(`/restaurants/${restaurantId}`, restaurantData);
//     return response;
//   };

//   uploadRestaurantImages = async (restaurantId, images) => {
//     const formData = new FormData();
//     images.forEach((image) => {
//       formData.append('images', image);
//     });

//     const response = await apiService.upload(
//       `/restaurants/${restaurantId}/images`,
//       formData
//     );
//     return response;
//   };

//   deleteRestaurant = async (restaurantId) => {
//     const response = await apiService.delete(`/restaurants/${restaurantId}`);
//     return response;
//   };

//   updateRestaurantStatus = async (restaurantId, statusData) => {
//     const response = await apiService.patch(`/restaurants/${restaurantId}/status`, statusData);
//     return response;
//   };


//     getUserRestaurants = async () => {
//   const response = await apiService.get('/restaurants/user');
//   return response;
// };
// }


// export const restaurantService = new RestaurantService();
// export default restaurantService;




import { apiService } from './api';

class RestaurantService {

  // ================================
  // CREATE RESTAURANT (WITH IMAGES)
  // ================================
  createRestaurant = async (restaurantData, images = []) => {
    try {
      console.log('📤 Creating restaurant with data:', restaurantData);

      const formData = new FormData();

      // Basic fields
      formData.append('name', restaurantData.name);
      formData.append('description', restaurantData.description);

      // Cuisine Handling
      if (Array.isArray(restaurantData.cuisine)) {
        restaurantData.cuisine.forEach(c => {
          if (c && c.trim() !== "") formData.append('cuisine', c.trim());
        });
      } else if (typeof restaurantData.cuisine === "string") {
        restaurantData.cuisine
          .split(',')
          .map(c => c.trim())
          .filter(Boolean)
          .forEach(cuisine => formData.append('cuisine', cuisine));
      } else {
        formData.append('cuisine', "");
      }

      // Address
      formData.append('street', restaurantData.address?.street || "");
      formData.append('city', restaurantData.address?.city || "");
      formData.append('state', restaurantData.address?.state || "");
      formData.append('pincode', restaurantData.address?.pincode || "");

      // Contact
      formData.append('phone', restaurantData.contact?.phone || "");
      formData.append('email', restaurantData.contact?.email || "");

      // Opening Hours
      formData.append('openTime', restaurantData.openingHours?.open || "09:00");
      formData.append('closeTime', restaurantData.openingHours?.close || "23:00");

      // Delivery
      formData.append('minDeliveryTime', restaurantData.deliveryTime?.min || "30");
      formData.append('maxDeliveryTime', restaurantData.deliveryTime?.max || "45");
      formData.append('deliveryCharge', restaurantData.deliveryCharge || "0");
      formData.append('minOrderAmount', restaurantData.minOrderAmount || "0");

      // Boolean Fields
      formData.append('isOpen', String(restaurantData.isOpen ?? true));
      formData.append('isActive', String(restaurantData.isActive ?? true));

      // Features
      formData.append('pureVeg', String(restaurantData.features?.pureVeg || false));
      formData.append('offersDelivery', String(restaurantData.features?.offersDelivery || true));
      formData.append('offersTakeaway', String(restaurantData.features?.offersTakeaway || false));
      formData.append('hasParking', String(restaurantData.features?.hasParking || false));
      formData.append('hasWifi', String(restaurantData.features?.hasWifi || false));

      // Images
      if (images?.length) {
        images.forEach(file => {
          if (file instanceof File) {
            formData.append("images", file);
          }
        });
      }

      console.log("📦 FormData Prepared.");

      return await apiService.upload('/restaurants', formData);

    } catch (error) {
      console.error("❌ Error creating restaurant:", error);
      throw this._extractError(error, "Failed to create restaurant");
    }
  };

  // ================================
  // GET RESTAURANTS LIST
  // ================================
  getRestaurants = async (filters = {}) => {
    const params = { ...filters };

    Object.keys(params).forEach(key => {
      if (params[key] === undefined || params[key] === "") {
        delete params[key];
      }
    });

    return await apiService.get('/restaurants', params);
  };

  // ================================
  // BASIC GET ROUTES
  // ================================
  getFeaturedRestaurants = async (location = null) => {
    const params = location ? { lat: location.latitude, lng: location.longitude } : {};
    return await apiService.get("/restaurants/featured", params);
  };

  getPopularCuisines = async (location = null) => {
    const params = location ? { lat: location.latitude, lng: location.longitude } : {};
    return await apiService.get("/restaurants/cuisines", params);
  };

  getRestaurantById = async (restaurantId) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");
    return await apiService.get(`/restaurants/${restaurantId}`);
  };

  getRestaurantMenu = async (restaurantId) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");
    return await apiService.get(`/restaurants/${restaurantId}/menu`);
  };

  searchRestaurants = async (params) => {
    return await apiService.get("/restaurants/search", params);
  };

  getRestaurantReviews = async (restaurantId, page = 1, limit = 10) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");

    return await apiService.get(`/restaurants/${restaurantId}/reviews`, { page, limit });
  };

  addRestaurantReview = async (restaurantId, reviewData) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");

    return await apiService.post(`/restaurants/${restaurantId}/reviews`, reviewData);
  };

  toggleFavorite = async (restaurantId) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");

    return await apiService.post(`/restaurants/${restaurantId}/favorite`);
  };

  getFavoriteRestaurants = async () => {
    return await apiService.get("/restaurants/favorites");
  };

  getRestaurantAnalytics = async (restaurantId, period = "week") => {
    if (!restaurantId) throw new Error("Restaurant ID missing");

    return await apiService.get(`/restaurants/${restaurantId}/analytics`, { period });
  };

  // ================================
  // UPDATE RESTAURANT 
  // ================================
  updateRestaurant = async (restaurantId, data) => {
    if (!restaurantId) throw new Error("Restaurant ID missing for update");
    return await apiService.put(`/restaurants/${restaurantId}`, data);
  };

  // ================================
  // UPLOAD IMAGES
  // ================================
  uploadRestaurantImages = async (restaurantId, images) => {
    if (!restaurantId) throw new Error("Restaurant ID missing");

    const formData = new FormData();
    images.forEach(img => formData.append("images", img));

    return await apiService.upload(`/restaurants/${restaurantId}/images`, formData);
  };

  // ================================
  // DELETE RESTAURANT
  // ================================
  deleteRestaurant = async (restaurantId) => {
    if (!restaurantId) throw new Error("Restaurant ID missing for delete");

    return await apiService.delete(`/restaurants/${restaurantId}`);
  };

  // ================================
  // UPDATE STATUS (OPEN / CLOSE)
  // ================================
  updateRestaurantStatus = async (restaurantId, statusData) => {
    if (!restaurantId) throw new Error("Restaurant ID missing for status update");

    return await apiService.patch(`/restaurants/${restaurantId}/status`, statusData);
  };

  // ================================
  // USER'S OWN RESTAURANTS
  // ================================
  getUserRestaurants = async () => {
    return await apiService.get("/restaurants/user");
  };

  // ================================
  // PRIVATE ERROR PARSER
  // ================================
  _extractError(error, fallback = "Something went wrong") {
    if (error.response?.data?.message) return new Error(error.response.data.message);
    if (error.response?.data) return new Error(JSON.stringify(error.response.data));
    return new Error(fallback);
  }
}

export const restaurantService = new RestaurantService();
export default restaurantService;
