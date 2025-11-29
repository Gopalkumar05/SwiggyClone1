

// import React, { createContext, useState, useContext } from 'react';
// import { foodService } from '../services/foodService';

// const FoodContext = createContext();

// export const useFood = () => {
//   const context = useContext(FoodContext);
//   if (!context) {
//     throw new Error('useFood must be used within a FoodProvider');
//   }
//   return context;
// };

// export const FoodProvider = ({ children }) => {
//   const [foods, setFoods] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [currentFood, setCurrentFood] = useState(null);

//   const getFoods = async (restaurantId, filters = {}) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.getFoods(restaurantId, filters);
//       setFoods(response.data || response.foods || []);
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getFood = async (foodId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.getFood(foodId);
//       setCurrentFood(response.data?.food || response.food || response.data);
//       return response.data?.food || response.food || response.data;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createFood = async (restaurantId, foodData) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.createFood(restaurantId, foodData);
//       const newFood = response.data?.food || response.food || response.data;
      
//       setFoods(prev => [...prev, newFood]);
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateFood = async (foodId, foodData) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.updateFood(foodId, foodData);
//       const updatedFood = response.data?.food || response.food || response.data;
      
//       setFoods(prev => prev.map(food => 
//         food.id === foodId || food._id === foodId ? updatedFood : food
//       ));
      
//       if (currentFood && (currentFood.id === foodId || currentFood._id === foodId)) {
//         setCurrentFood(updatedFood);
//       }
      
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteFood = async (foodId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.deleteFood(foodId);
      
//       setFoods(prev => prev.filter(food => 
//         food.id !== foodId && food._id !== foodId
//       ));
      
//       if (currentFood && (currentFood.id === foodId || currentFood._id === foodId)) {
//         setCurrentFood(null);
//       }
      
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getCategories = async (restaurantId) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.getFoodCategories(restaurantId);
//       const categories = response.data?.categories || response.categories || response.data || [];
//       setCategories(categories);
//       return categories;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateAvailability = async (foodId, isAvailable) => {
//     try {
//       const response = await foodService.updateFoodAvailability(foodId, isAvailable);
      
//       setFoods(prev => prev.map(food => 
//         (food.id === foodId || food._id === foodId) 
//           ? { ...food, isAvailable } 
//           : food
//       ));
      
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   const searchFoods = async (query, filters = {}) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.searchFoods(query, filters);
//       return response.data || response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getPopularFoods = async (limit = 10, restaurantId = null) => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await foodService.getPopularFoods(limit, restaurantId);
//       return response.data || response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message;
//       setError(errorMsg);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const clearError = () => setError('');
//   const clearFoods = () => setFoods([]);
//   const clearCurrentFood = () => setCurrentFood(null);

//   const value = {
//     // State
//     foods,
//     categories,
//     currentFood,
//     loading,
//     error,

//     // Actions
//     getFoods,
//     getFood,
//     createFood,
//     updateFood,
//     deleteFood,
//     getCategories,
//     updateAvailability,
//     searchFoods,
//     getPopularFoods,
//     clearError,
//     clearFoods,
//     clearCurrentFood,
//     setCurrentFood,

//     // Computed
//     hasFoods: foods.length > 0,
//     hasCategories: categories.length > 0,
//   };

//   return (
//     <FoodContext.Provider value={value}>
//       {children}
//     </FoodContext.Provider>
//   );
// };

// export default FoodContext;


import React, { createContext, useState, useContext } from 'react';
import { foodService } from '../services/foodService';

const FoodContext = createContext();

export const useFood = () => {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFood must be used within a FoodProvider');
  }
  return context;
};

export const FoodProvider = ({ children }) => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentFood, setCurrentFood] = useState(null);

  const getFoods = async (restaurantId, filters = {}) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.getFoods(restaurantId, filters);
      setFoods(response.data || []);
      return response;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getFood = async (foodId) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.getFood(foodId);
      setCurrentFood(response.data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // const createFood = async (restaurantId, foodData) => {
  //   try {
  //     setLoading(true);
  //     setError('');
  //     const response = await foodService.createFood(restaurantId, foodData);
  //     const newFood = response.data;
      
  //     setFoods(prev => [...prev, newFood]);
  //     return response;
  //   } catch (error) {
  //     const errorMsg = error.response?.data?.message || error.message;
  //     setError(errorMsg);
  //     throw error;
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Context/FoodContext.js
const createFood = async (restaurantId, foodData) => {
  try {
    setLoading(true);
    setError('');
    
    // Validate restaurantId
    if (!restaurantId || restaurantId === 'undefined') {
      throw new Error('Restaurant ID is required');
    }
    
    console.log('Creating food for restaurant:', restaurantId);
    
    const response = await foodService.createFood(restaurantId, foodData);
    const newFood = response.data;
    
    setFoods(prev => [...prev, newFood]);
    return response;
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.message;
    setError(errorMsg);
    console.error('Create food error:', error);
    throw error;
  } finally {
    setLoading(false);
  }
};

  const updateFood = async (foodId, foodData) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.updateFood(foodId, foodData);
      const updatedFood = response.data;
      
      setFoods(prev => prev.map(food => 
        food._id === foodId ? updatedFood : food
      ));
      
      if (currentFood && currentFood._id === foodId) {
        setCurrentFood(updatedFood);
      }
      
      return response;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteFood = async (foodId) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.deleteFood(foodId);
      
      setFoods(prev => prev.filter(food => food._id !== foodId));
      
      if (currentFood && currentFood._id === foodId) {
        setCurrentFood(null);
      }
      
      return response;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async (restaurantId) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.getFoodCategories(restaurantId);
      const categories = response.data || [];
      setCategories(categories);
      return categories;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateAvailability = async (foodId, isAvailable) => {
    try {
      const response = await foodService.updateFoodAvailability(foodId, isAvailable);
      
      setFoods(prev => prev.map(food => 
        food._id === foodId ? { ...food, isAvailable } : food
      ));
      
      return response;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    }
  };

  const searchFoods = async (query, filters = {}) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.searchFoods(query, filters);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getPopularFoods = async (limit = 10, restaurantId = null) => {
    try {
      setLoading(true);
      setError('');
      const response = await foodService.getPopularFoods(limit, restaurantId);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      setError(errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError('');
  const clearFoods = () => setFoods([]);
  const clearCurrentFood = () => setCurrentFood(null);

  const value = {
    // State
    foods,
    categories,
    currentFood,
    loading,
    error,

    // Actions
    getFoods,
    getFood,
    createFood,
    updateFood,
    deleteFood,
    getCategories,
    updateAvailability,
    searchFoods,
    getPopularFoods,
    clearError,
    clearFoods,
    clearCurrentFood,
    setCurrentFood,

    // Computed
    hasFoods: foods.length > 0,
    hasCategories: categories.length > 0,
  };

  return (
    <FoodContext.Provider value={value}>
      {children}
    </FoodContext.Provider>
  );
};

export default FoodContext;