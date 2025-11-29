import { useState, useEffect, useCallback } from 'react';
import { restaurantService } from '../services/restaurantService';
import { useApp } from './useApp';

export const useRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [popularCuisines, setPopularCuisines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    cuisine: '',
    rating: 0,
    deliveryTime: '',
    minOrder: 0,
    sortBy: 'rating'
  });

  const { location, addToRecentRestaurants } = useApp();

  // Fetch all restaurants with filters
  const fetchRestaurants = useCallback(async (customFilters = {}) => {
    try {
      setLoading(true);
      setError(null);

      const mergedFilters = { ...filters, ...customFilters, location };
      const data = await restaurantService.getRestaurants(mergedFilters);
      
      setRestaurants(data.restaurants);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch restaurants');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [filters, location]);

  // Fetch featured restaurants
  const fetchFeaturedRestaurants = useCallback(async () => {
    try {
      setLoading(true);
      const data = await restaurantService.getFeaturedRestaurants(location);
      setFeaturedRestaurants(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch featured restaurants');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [location]);

  // Fetch popular cuisines
  const fetchPopularCuisines = useCallback(async () => {
    try {
      const data = await restaurantService.getPopularCuisines(location);
      setPopularCuisines(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch popular cuisines');
      throw err;
    }
  }, [location]);

  // Search restaurants
  const searchRestaurants = useCallback(async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);

      const data = await restaurantService.searchRestaurants({
        search: searchTerm,
        location
      });

      setRestaurants(data.restaurants);
      return data;
    } catch (err) {
      setError(err.message || 'Search failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [location]);

  // Get restaurant by ID
  const getRestaurantById = useCallback(async (restaurantId) => {
    try {
      setLoading(true);
      setError(null);

      const restaurant = await restaurantService.getRestaurantById(restaurantId);
      
      // Add to recent restaurants
      addToRecentRestaurants(restaurant);
      
      return restaurant;
    } catch (err) {
      setError(err.message || 'Failed to fetch restaurant details');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [addToRecentRestaurants]);

  // Get restaurant menu
  const getRestaurantMenu = useCallback(async (restaurantId) => {
    try {
      setLoading(true);
      const menu = await restaurantService.getRestaurantMenu(restaurantId);
      return menu;
    } catch (err) {
      setError(err.message || 'Failed to fetch restaurant menu');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Clear filters
  const clearFilters = useCallback(() => {
    setFilters({
      cuisine: '',
      rating: 0,
      deliveryTime: '',
      minOrder: 0,
      sortBy: 'rating'
    });
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await Promise.all([
          fetchFeaturedRestaurants(),
          fetchPopularCuisines()
        ]);
      } catch (err) {
        console.error('Error loading initial data:', err);
      }
    };

    loadInitialData();
  }, [fetchFeaturedRestaurants, fetchPopularCuisines]);

  return {
    // State
    restaurants,
    featuredRestaurants,
    popularCuisines,
    loading,
    error,
    filters,

    // Actions
    fetchRestaurants,
    fetchFeaturedRestaurants,
    fetchPopularCuisines,
    searchRestaurants,
    getRestaurantById,
    getRestaurantMenu,
    updateFilters,
    clearFilters,
    clearError
  };
};

export default useRestaurants;