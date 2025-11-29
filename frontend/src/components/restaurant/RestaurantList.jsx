

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import RestaurantCard from './RestaurantCard';
import Loader, { RestaurantSkeleton } from '../common/Loader';

const RestaurantList = ({ restaurants = [], loading, searchTerm = '', onFiltersChange, currentFilters }) => {
  const location = useLocation();
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [sortBy, setSortBy] = useState('rating');
  const [localFilters, setLocalFilters] = useState({
    cuisine: [],
    rating: 0,
    deliveryTime: '',
    vegOnly: false,
    isOpen: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Initialize local filters from currentFilters - only on mount
  useEffect(() => {
    const newFilters = {
      cuisine: currentFilters.cuisine ? [currentFilters.cuisine] : [],
      rating: currentFilters.rating ? parseFloat(currentFilters.rating) : 0,
      deliveryTime: currentFilters.deliveryTime || '',
      isOpen: currentFilters.isOpen === 'true'
    };
    setLocalFilters(newFilters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array - only run once on mount

  // Extract unique cuisines with counts
  const cuisinesWithCounts = useMemo(() => {
    if (!restaurants || !Array.isArray(restaurants)) return [];
    
    const cuisineCounts = restaurants.reduce((acc, restaurant) => {
      if (restaurant.cuisine && Array.isArray(restaurant.cuisine)) {
        restaurant.cuisine.forEach(cuisine => {
          acc[cuisine] = (acc[cuisine] || 0) + 1;
        });
      }
      return acc;
    }, {});

    return Object.entries(cuisineCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15);
  }, []);

  // Filter and sort restaurants - fixed with stable dependencies
  useEffect(() => {
    if (!restaurants || !Array.isArray(restaurants)) {
      setFilteredRestaurants([]);
      return;
    }

    let filtered = [...restaurants];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(restaurant =>
        restaurant.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (Array.isArray(restaurant.cuisine) && 
         restaurant.cuisine.some(c => c?.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        restaurant.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply cuisine filters
    if (localFilters.cuisine.length > 0) {
      filtered = filtered.filter(restaurant =>
        Array.isArray(restaurant.cuisine) &&
        restaurant.cuisine.some(c => localFilters.cuisine.includes(c))
      );
    }

    // Apply rating filter
    if (localFilters.rating > 0) {
      filtered = filtered.filter(restaurant => 
        restaurant.rating >= localFilters.rating
      );
    }

    // Apply delivery time filter
    if (localFilters.deliveryTime) {
      filtered = filtered.filter(restaurant => 
        restaurant.deliveryTime?.max <= parseInt(localFilters.deliveryTime)
      );
    }

    // Apply open now filter
    if (localFilters.isOpen) {
      filtered = filtered.filter(restaurant => 
        restaurant.isOpen && restaurant.isActive
      );
    }

    // Apply veg filter
    if (localFilters.vegOnly) {
      filtered = filtered.filter(restaurant => 
        restaurant.features?.pureVeg === true
      );
    }

    // Apply sorting
    let sorted = [...filtered];
    switch (sortBy) {
      case 'rating':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'deliveryTime':
        sorted.sort((a, b) => (a.deliveryTime?.min || 999) - (b.deliveryTime?.min || 999));
        break;
      case 'deliveryCharge':
        sorted.sort((a, b) => (a.deliveryCharge || 0) - (b.deliveryCharge || 0));
        break;
      case 'minOrder':
        sorted.sort((a, b) => (a.minOrderAmount || 0) - (b.minOrderAmount || 0));
        break;
      case 'name':
        sorted.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        break;
      default:
        break;
    }

    setFilteredRestaurants(sorted);
    setCurrentPage(1);
  }, [restaurants, searchTerm, sortBy, localFilters]); // Stable dependencies

  // Pagination
  const paginatedRestaurants = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredRestaurants.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredRestaurants, currentPage]);

  const totalPages = Math.ceil(filteredRestaurants.length / itemsPerPage);

  // Handle filter changes without causing re-renders
  const handleLocalFilterChange = useCallback((newFilters) => {
    setLocalFilters(prev => {
      const updated = { ...prev, ...newFilters };
      
      // Notify parent component of filter changes
      const parentFilters = {
        cuisine: updated.cuisine.length > 0 ? updated.cuisine[0] : '',
        rating: updated.rating > 0 ? updated.rating.toString() : '',
        deliveryTime: updated.deliveryTime || '',
        isOpen: updated.isOpen ? 'true' : ''
      };
      
      onFiltersChange(parentFilters);
      
      return updated;
    });
  }, [onFiltersChange]);

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    const clearedFilters = {
      cuisine: [],
      rating: 0,
      deliveryTime: '',
      vegOnly: false,
      isOpen: false
    };
    setLocalFilters(clearedFilters);
    setSortBy('rating');
    onFiltersChange({
      cuisine: '',
      rating: '',
      deliveryTime: '',
      isOpen: ''
    });
  }, [onFiltersChange]);

  // Individual filter removal handlers
  const removeCuisineFilter = useCallback((cuisineToRemove) => {
    handleLocalFilterChange({
      cuisine: localFilters.cuisine.filter(c => c !== cuisineToRemove)
    });
  }, [localFilters.cuisine, handleLocalFilterChange]);

  const removeRatingFilter = useCallback(() => {
    handleLocalFilterChange({ rating: 0 });
  }, [handleLocalFilterChange]);

  const removeDeliveryTimeFilter = useCallback(() => {
    handleLocalFilterChange({ deliveryTime: '' });
  }, [handleLocalFilterChange]);

  const removeVegFilter = useCallback(() => {
    handleLocalFilterChange({ vegOnly: false });
  }, [handleLocalFilterChange]);

  const removeOpenFilter = useCallback(() => {
    handleLocalFilterChange({ isOpen: false });
  }, [handleLocalFilterChange]);

  // Check if any filter is active
  const hasActiveFilters = localFilters.cuisine.length > 0 || 
                          localFilters.rating > 0 || 
                          localFilters.deliveryTime || 
                          localFilters.vegOnly || 
                          localFilters.isOpen;

  if (loading && restaurants.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RestaurantSkeleton count={12} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Results and Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            {searchTerm ? `Results for "${searchTerm}"` : 'All Restaurants'}
            <span className="text-gray-500 text-lg ml-2 font-normal">
              ({filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'restaurant' : 'restaurants'})
            </span>
          </h2>
          
          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="flex items-center flex-wrap gap-2 mt-2">
              <span className="text-sm text-gray-600">Active filters:</span>
              {localFilters.cuisine.map(cuisine => (
                <span 
                  key={`cuisine-filter-${cuisine}`}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800"
                >
                  {cuisine}
                  <button
                    onClick={() => removeCuisineFilter(cuisine)}
                    className="ml-1 hover:text-orange-900"
                  >
                    ×
                  </button>
                </span>
              ))}
              {localFilters.rating > 0 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                  {localFilters.rating}+ Rating
                  <button
                    onClick={removeRatingFilter}
                    className="ml-1 hover:text-blue-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {localFilters.deliveryTime && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                  Under {localFilters.deliveryTime} min
                  <button
                    onClick={removeDeliveryTimeFilter}
                    className="ml-1 hover:text-green-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {localFilters.vegOnly && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                  Pure Veg
                  <button
                    onClick={removeVegFilter}
                    className="ml-1 hover:text-green-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {localFilters.isOpen && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                  Open Now
                  <button
                    onClick={removeOpenFilter}
                    className="ml-1 hover:text-purple-900"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={clearAllFilters}
                className="text-sm text-orange-600 hover:text-orange-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Filter Toggle for Mobile */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
            {hasActiveFilters && (
              <span className="ml-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {localFilters.cuisine.length + (localFilters.rating > 0 ? 1 : 0) + (localFilters.deliveryTime ? 1 : 0) + (localFilters.vegOnly ? 1 : 0) + (localFilters.isOpen ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="rating">Sort by Rating</option>
            <option value="deliveryTime">Fast Delivery First</option>
            <option value="deliveryCharge">Lowest Delivery Fee</option>
            <option value="minOrder">Lowest Minimum Order</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className={`lg:w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-orange-600 hover:text-orange-700"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-6">
              {/* Quick Filters */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Filters</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleLocalFilterChange({ isOpen: !localFilters.isOpen })}
                    className={`flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors ${
                      localFilters.isOpen
                        ? 'bg-green-100 text-green-700 border-green-500' 
                        : 'bg-white text-gray-600 border-gray-300 hover:border-green-500'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                    Open Now
                  </button>
                  <button
                    onClick={() => handleLocalFilterChange({ rating: localFilters.rating === 4 ? 0 : 4 })}
                    className={`flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors ${
                      localFilters.rating === 4
                        ? 'bg-orange-100 text-orange-700 border-orange-500' 
                        : 'bg-white text-gray-600 border-gray-300 hover:border-orange-500'
                    }`}
                  >
                    ⭐ 4.0+
                  </button>
                  <button
                    onClick={() => handleLocalFilterChange({ deliveryTime: localFilters.deliveryTime === '30' ? '' : '30' })}
                    className={`flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors ${
                      localFilters.deliveryTime === '30'
                        ? 'bg-blue-100 text-blue-700 border-blue-500' 
                        : 'bg-white text-gray-600 border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    🕒 30 min
                  </button>
                  <button
                    onClick={() => handleLocalFilterChange({ vegOnly: !localFilters.vegOnly })}
                    className={`flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors ${
                      localFilters.vegOnly
                        ? 'bg-green-100 text-green-700 border-green-500' 
                        : 'bg-white text-gray-600 border-gray-300 hover:border-green-500'
                    }`}
                  >
                    🥬 Pure Veg
                  </button>
                </div>
              </div>

              {/* Cuisine Filters */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Cuisines</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {cuisinesWithCounts.map(([cuisine, count]) => (
                    <label key={`cuisine-${cuisine}`} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={localFilters.cuisine.includes(cuisine)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleLocalFilterChange({
                                cuisine: [...localFilters.cuisine, cuisine]
                              });
                            } else {
                              handleLocalFilterChange({
                                cuisine: localFilters.cuisine.filter(c => c !== cuisine)
                              });
                            }
                          }}
                          className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-900">
                          {cuisine}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                        {count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Minimum Rating</h4>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0].map(rating => (
                    <button
                      key={`rating-${rating}`}
                      onClick={() => handleLocalFilterChange({ 
                        rating: localFilters.rating === rating ? 0 : rating 
                      })}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        localFilters.rating === rating
                          ? 'bg-orange-100 text-orange-700 border border-orange-500' 
                          : 'bg-white text-gray-600 border border-gray-300 hover:border-orange-500'
                      }`}
                    >
                      <span className="flex items-center">
                        <span className="text-yellow-500 mr-2">⭐</span>
                        {rating}+ and above
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Time Filter */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Delivery Time</h4>
                <div className="space-y-2">
                  {[
                    { value: '30', label: 'Under 30 minutes' },
                    { value: '45', label: 'Under 45 minutes' },
                    { value: '60', label: 'Under 60 minutes' }
                  ].map(({ value, label }) => (
                    <button
                      key={`delivery-${value}`}
                      onClick={() => handleLocalFilterChange({ 
                        deliveryTime: localFilters.deliveryTime === value ? '' : value 
                      })}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        localFilters.deliveryTime === value
                          ? 'bg-blue-100 text-blue-700 border border-blue-500' 
                          : 'bg-white text-gray-600 border border-gray-300 hover:border-blue-500'
                      }`}
                    >
                      <span className="flex items-center">
                        <span className="mr-2">🕒</span>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="flex-1">
          {loading && restaurants.length > 0 ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
                <span className="ml-2 text-gray-600">Updating results...</span>
              </div>
            </div>
          ) : filteredRestaurants.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg shadow-sm">
              <div className="text-gray-400 text-6xl mb-4">🍕</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No restaurants found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {searchTerm 
                  ? `We couldn't find any restaurants matching "${searchTerm}". Try adjusting your search or filters.`
                  : 'No restaurants match your current filters. Try adjusting your criteria.'
                }
              </p>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedRestaurants.map(restaurant => (
                  <RestaurantCard 
                    key={`restaurant-${restaurant._id}`}
                    restaurant={restaurant} 
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-8">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  <div className="flex space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = i + 1;
                      return (
                        <button
                          key={`page-${page}`}
                          onClick={() => setCurrentPage(page)}
                          className={`px-3 py-2 text-sm font-medium rounded-md ${
                            currentPage === page
                              ? 'bg-orange-600 text-white'
                              : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;