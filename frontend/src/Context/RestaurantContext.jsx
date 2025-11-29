

// import React, { createContext, useState, useContext, useCallback } from 'react';
// import { restaurantService } from '../services/restaurantService';
// import { useAuth } from './AuthContext';

// const RestaurantContext = createContext();

// export const useRestaurant = () => {
//   const context = useContext(RestaurantContext);
//   if (!context) {
//     throw new Error('useRestaurant must be used within a RestaurantProvider');
//   }
//   return context;
// };

// export const RestaurantProvider = ({ children }) => {
//   const [currentRestaurant, setCurrentRestaurant] = useState(null);
//   const [restaurants, setRestaurants] = useState([]);
//   const [userRestaurants, setUserRestaurants] = useState([]); // ADD THIS LINE
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { user } = useAuth();

//   // ADD THIS FUNCTION - Get restaurants owned by the current user
//   const loadUserRestaurants = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('🔄 Loading user restaurants...');
      
//       const response = await restaurantService.getUserRestaurants();
//       console.log('✅ User restaurants loaded:', response.data.restaurants?.length);
      
//       setUserRestaurants(response.data.restaurants || []);
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch user restaurants';
//       console.error('❌ Error loading user restaurants:', errorMessage);
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   const getRestaurants = useCallback(async (filters = {}) => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('🔄 Fetching restaurants with filters:', filters);
      
//       const response = await restaurantService.getRestaurants(filters);
//       console.log('✅ Restaurants fetched successfully:', response.data.restaurants?.length);
      
//       setRestaurants(response.data.restaurants || []);
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch restaurants';
//       console.error('❌ Error fetching restaurants:', errorMessage);
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   const getFeaturedRestaurants = useCallback(async (location = null) => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('🔄 Fetching featured restaurants');
      
//       const response = await restaurantService.getFeaturedRestaurants(location);
//       console.log('✅ Featured restaurants fetched successfully:', response.data.restaurants?.length);
      
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch featured restaurants';
//       console.error('❌ Error fetching featured restaurants:', errorMessage);
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   const getPopularCuisines = useCallback(async (location = null) => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('🔄 Fetching popular cuisines');
      
//       const response = await restaurantService.getPopularCuisines(location);
//       console.log('✅ Popular cuisines fetched successfully:', response.data.cuisines?.length);
      
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch popular cuisines';
//       console.error('❌ Error fetching popular cuisines:', errorMessage);
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   const getRestaurantById = async (restaurantId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.getRestaurantById(restaurantId);
//       setCurrentRestaurant(response.data.restaurant);
//       return response.data.restaurant;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch restaurant';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getRestaurantMenu = async (restaurantId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.getRestaurantMenu(restaurantId);
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch menu';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createRestaurant = async (restaurantData, images = []) => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('🚀 Creating restaurant in context:', {
//         restaurantData,
//         imageCount: images.length,
//         images: images.map(img => ({
//           name: img.name,
//           type: img.type,
//           size: img.size
//         }))
//       });
      
//       // Basic validation only - let backend handle detailed validation
//       if (!restaurantData) {
//         throw new Error('No restaurant data provided');
//       }

//       if (!restaurantData.name || !restaurantData.name.trim()) {
//         throw new Error('Restaurant name is required');
//       }

//       console.log('✅ Basic validation passed, calling API with images...');
      
//       // Pass both restaurantData and images to the service
//       const response = await restaurantService.createRestaurant(restaurantData, images);
      
//       console.log('🎉 Restaurant created successfully in context:', response.data);
      
//       // Add the new restaurant to the local state if needed
//       if (response.data.restaurant) {
//         setRestaurants(prev => [...prev, response.data.restaurant]);
//         setUserRestaurants(prev => [...prev, response.data.restaurant]); // ADD THIS LINE
//       }
      
//       return response;
//     } catch (error) {
//       console.error('💥 Error in createRestaurant context:', error);
//       const errorMessage = error.message || 'Failed to create restaurant';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateRestaurant = async (restaurantId, restaurantData) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.updateRestaurant(restaurantId, restaurantData);
//       if (currentRestaurant?._id === restaurantId) {
//         setCurrentRestaurant(response.data.restaurant);
//       }
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to update restaurant';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const uploadRestaurantImages = async (restaurantId, images) => {
//     try {
//       setLoading(true);
//       setError('');
//       console.log('📸 Uploading images for restaurant:', restaurantId, images);
      
//       const response = await restaurantService.uploadRestaurantImages(restaurantId, images);
      
//       console.log('✅ Images uploaded successfully:', response.data);
      
//       // Update current restaurant if it's the one we're uploading images for
//       if (currentRestaurant?._id === restaurantId && response.data.restaurant) {
//         setCurrentRestaurant(response.data.restaurant);
//       }
      
//       return response.data;
//     } catch (error) {
//       console.error('❌ Error uploading images:', error);
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to upload images';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleFavorite = async (restaurantId) => {
//     try {
//       const response = await restaurantService.toggleFavorite(restaurantId);
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to toggle favorite';
//       setError(errorMessage);
//       throw error;
//     }
//   };

//   const getFavoriteRestaurants = async () => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.getFavoriteRestaurants();
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch favorites';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateRestaurantStatus = async (restaurantId, statusData) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.updateRestaurantStatus(restaurantId, statusData);
//       if (currentRestaurant?._id === restaurantId) {
//         setCurrentRestaurant(response.data.restaurant);
//       }
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to update status';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteRestaurant = async (restaurantId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await restaurantService.deleteRestaurant(restaurantId);
//       // Remove from current restaurants list
//       setRestaurants(prev => prev.filter(restaurant => restaurant._id !== restaurantId));
//       // Remove from user restaurants list
//       setUserRestaurants(prev => prev.filter(restaurant => restaurant._id !== restaurantId)); // ADD THIS LINE
//       // Clear current restaurant if it's the one being deleted
//       if (currentRestaurant?._id === restaurantId) {
//         setCurrentRestaurant(null);
//       }
//       return response.data;
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to delete restaurant';
//       setError(errorMessage);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const clearError = () => {
//     setError('');
//   };

//   const clearCurrentRestaurant = () => {
//     setCurrentRestaurant(null);
//   };

//   const value = {
//     // State
//     currentRestaurant,
//     restaurants,
//     userRestaurants, // ADD THIS LINE
//     loading,
//     error,

//     // Actions
//     getRestaurants,
//     getFeaturedRestaurants,
//     getPopularCuisines,
//     getRestaurantById,
//     getRestaurantMenu,
//     createRestaurant,
//     updateRestaurant,
//     uploadRestaurantImages,
//     toggleFavorite,
//     getFavoriteRestaurants,
//     updateRestaurantStatus,
//     deleteRestaurant,
//     loadUserRestaurants, // ADD THIS LINE - THIS IS THE MISSING FUNCTION!
//     clearError,
//     clearCurrentRestaurant,
//     setCurrentRestaurant,

//     // Computed
//     hasRestaurants: restaurants.length > 0,
//     hasUserRestaurants: userRestaurants.length > 0, // ADD THIS LINE
//   };

//   return (
//     <RestaurantContext.Provider value={value}>
//       {children}
//     </RestaurantContext.Provider>
//   );
// };

// export default RestaurantContext;

import React, { createContext, useState, useContext, useCallback } from 'react';
import { restaurantService } from '../services/restaurantService';
import { useAuth } from './AuthContext';

const RestaurantContext = createContext();

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};

export const RestaurantProvider = ({ children }) => {
  const [currentRestaurant, setCurrentRestaurant] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [userRestaurants, setUserRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  // ========================
  // GET USER RESTAURANTS
  // ========================
  const loadUserRestaurants = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      console.log('🔄 Loading user restaurants...');

      const response = await restaurantService.getUserRestaurants();

      const list = response.data.restaurants || [];

      console.log("✅ User Restaurants:", list.length);

      setUserRestaurants(list);
      return list;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      console.error("❌ loadUserRestaurants Error:", msg);
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // ========================
  // GET ALL RESTAURANTS
  // ========================
  const getRestaurants = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError('');

      console.log("🔄 Fetching restaurants...");

      const response = await restaurantService.getRestaurants(filters);

      const list = response.data.data?.restaurants || [];

      console.log("✅ Restaurants Count:", list.length);

      setRestaurants(list);
      return list;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      console.error("❌ getRestaurants Error:", msg);
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // ========================
  // FEATURED
  // ========================
  const getFeaturedRestaurants = useCallback(async (location = null) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.getFeaturedRestaurants(location);

      return response.data.data?.restaurants || [];

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // ========================
  // POPULAR CUISINES
  // ========================
  const getPopularCuisines = useCallback(async (location = null) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.getPopularCuisines(location);

      return response.data.data?.cuisines || [];

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      console.log(error);
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // ========================
  // GET BY ID
  // ========================
  const getRestaurantById = async (restaurantId) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.getRestaurantById(restaurantId);

      const restaurant = response.data.data?.restaurant;
      setCurrentRestaurant(restaurant);

      return restaurant;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // MENU
  // ========================
  const getRestaurantMenu = async (restaurantId) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.getRestaurantMenu(restaurantId);
      return response.data;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // CREATE RESTAURANT
  // ========================
  const createRestaurant = async (restaurantData, images = []) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.createRestaurant(restaurantData, images);

      const newRestaurant = response.data.data?.restaurant;

      if (newRestaurant) {
        setRestaurants(prev => [...prev, newRestaurant]);
        setUserRestaurants(prev => [...prev, newRestaurant]);
      }

      return newRestaurant;

    } catch (error) {
      const msg = error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // UPDATE RESTAURANT
  // ========================
  const updateRestaurant = async (restaurantId, data) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.updateRestaurant(restaurantId, data);

      const updated = response.data.data?.restaurant;

      setRestaurants(prev => prev.map(r => r._id === restaurantId ? updated : r));
      setUserRestaurants(prev => prev.map(r => r._id === restaurantId ? updated : r));

      if (currentRestaurant?._id === restaurantId) {
        setCurrentRestaurant(updated);
      }

      return updated;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // UPLOAD IMAGES
  // ========================
  const uploadRestaurantImages = async (restaurantId, images) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.uploadRestaurantImages(restaurantId, images);

      const updated = response.data.data?.restaurant;

      if (currentRestaurant?._id === restaurantId) {
        setCurrentRestaurant(updated);
      }

      return updated;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // STATUS UPDATE
  // ========================
  const updateRestaurantStatus = async (restaurantId, statusData) => {
    try {
      setLoading(true);
      setError('');

      const response = await restaurantService.updateRestaurantStatus(restaurantId, statusData);

      const updated = response.data.data?.restaurant;

      if (currentRestaurant?._id === restaurantId) {
        setCurrentRestaurant(updated);
      }

      return updated;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // DELETE RESTAURANT
  // ========================
  const deleteRestaurant = async (restaurantId) => {
    try {
      setLoading(true);
      setError('');

      await restaurantService.deleteRestaurant(restaurantId);

      setRestaurants(prev => prev.filter(r => r._id !== restaurantId));
      setUserRestaurants(prev => prev.filter(r => r._id !== restaurantId));

      if (currentRestaurant?._id === restaurantId) {
        setCurrentRestaurant(null);
      }

      return true;

    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setError(msg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  const clearError = () => setError('');
  const clearCurrentRestaurant = () => setCurrentRestaurant(null);

  // ========================
  return (
    <RestaurantContext.Provider
      value={{
        currentRestaurant,
        restaurants,
        userRestaurants,
        loading,
        error,

        getRestaurants,
        getFeaturedRestaurants,
        getPopularCuisines,
        getRestaurantById,
        getRestaurantMenu,

        createRestaurant,
        updateRestaurant,
        uploadRestaurantImages,
        updateRestaurantStatus,
        deleteRestaurant,
        loadUserRestaurants,

        clearError,
        clearCurrentRestaurant,
        setCurrentRestaurant,

        hasRestaurants: restaurants.length > 0,
        hasUserRestaurants: userRestaurants.length > 0,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export default RestaurantContext;
