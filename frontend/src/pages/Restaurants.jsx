
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRestaurant } from '../Context/RestaurantContext';
import RestaurantList from '../components/restaurant/RestaurantList';
import Loader from '../components/common/Loader';

const Restaurants = () => {
  const [searchParams] = useSearchParams();
  const { getRestaurants, restaurants, loading, error } = useRestaurant();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    cuisine: searchParams.get('cuisine') || '',
    rating: searchParams.get('rating') || '',
    deliveryTime: searchParams.get('deliveryTime') || '',
    isOpen: searchParams.get('isOpen') || ''
  });

  // Memoized fetch function
  const fetchRestaurants = useCallback(async () => {
    try {
      const queryFilters = {
        ...filters,
        search: searchTerm
      };
      
      await getRestaurants(queryFilters);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  }, [filters, searchTerm, getRestaurants]);

  // Fetch restaurants when filters or search term change
  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  // Handle filter changes
  const handleFilterChange = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  if (loading && restaurants.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader type="spinner" size="large" text="Finding restaurants..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {searchTerm ? `Search: "${searchTerm}"` : 'All Restaurants'}
              </h1>
              <p className="text-gray-600 mt-2">
                Discover the best food and drinks in your area
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="mt-4 md:mt-0 flex items-center space-x-6 text-sm text-gray-600">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{restaurants.length}</div>
                <div>Restaurants</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {restaurants.filter(r => r.isOpen).length}
                </div>
                <div>Open Now</div>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            {filters.cuisine && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
                Cuisine: {filters.cuisine}
                <button
                  onClick={() => handleFilterChange({ cuisine: '' })}
                  className="ml-2 hover:text-orange-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.rating && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
                Rating: {filters.rating}+
                <button
                  onClick={() => handleFilterChange({ rating: '' })}
                  className="ml-2 hover:text-orange-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.deliveryTime && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
                Delivery: {filters.deliveryTime}min
                <button
                  onClick={() => handleFilterChange({ deliveryTime: '' })}
                  className="ml-2 hover:text-orange-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.isOpen && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
                Open Now
                <button
                  onClick={() => handleFilterChange({ isOpen: '' })}
                  className="ml-2 hover:text-orange-900"
                >
                  ×
                </button>
              </span>
            )}
            {(filters.cuisine || filters.rating || filters.deliveryTime || filters.isOpen) && (
              <button
                onClick={() => setFilters({ cuisine: '', rating: '', deliveryTime: '', isOpen: '' })}
                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <div className="flex items-center">
                <div className="text-red-600 text-sm">
                  <strong>Error:</strong> {error}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Restaurant List */}
      <RestaurantList
        restaurants={restaurants}
        loading={loading}
        searchTerm={searchTerm}
        onFiltersChange={handleFilterChange}
        currentFilters={filters}
      />

      {/* No Results */}
      {!loading && restaurants.length === 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="text-6xl text-gray-300 mb-4">🍕</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              No restaurants found
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm
                ? `We couldn't find any restaurants matching "${searchTerm}". Try adjusting your search or filters.`
                : 'No restaurants are currently available in your area. Please try again later.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilters({ cuisine: '', rating: '', deliveryTime: '', isOpen: '' });
                }}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                View All Restaurants
              </button>
              <button
                onClick={() => window.history.back()}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;