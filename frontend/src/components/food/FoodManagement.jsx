// components/food/FoodManagement.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFood } from '../../Context/FoodContext';
import { useRestaurant } from '../../Context/RestaurantContext';
import toast from 'react-hot-toast';

const FoodManagement = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const { foods, getFoods, deleteFood, updateAvailability, loading } = useFood();
  const { getRestaurantById, currentRestaurant } = useRestaurant();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, [restaurantId]);

  const loadData = async () => {
    try {
      await getRestaurantById(restaurantId);
      await getFoods(restaurantId);
    } catch (error) {
      toast.error('Failed to load data');
      console.error('Error loading data:', error);
    }
  };

  const handleDeleteFood = async (foodId, foodName) => {
    if (window.confirm(`Are you sure you want to delete "${foodName}"?`)) {
      try {
        await deleteFood(foodId);
        toast.success('Food item deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete food item');
      }
    }
  };

  const handleToggleAvailability = async (foodId, currentStatus, foodName) => {
    try {
      await updateAvailability(foodId, !currentStatus);
      toast.success(`Food item ${!currentStatus ? 'enabled' : 'disabled'} successfully!`);
    } catch (error) {
      toast.error('Failed to update availability');
    }
  };

  const categories = [...new Set(foods.map(food => food.category).filter(Boolean))];

  const filteredFoods = foods.filter(food => {
    const matchesCategory = categoryFilter === 'all' || food.category === categoryFilter;
    const matchesAvailability = availabilityFilter === 'all' || 
      (availabilityFilter === 'available' && food.isAvailable) ||
      (availabilityFilter === 'unavailable' && !food.isAvailable);
    
    return matchesCategory && matchesAvailability;
  });

  if (loading && foods.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading food items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Manage Food Items
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                {currentRestaurant?.name || 'Restaurant'} - Manage your menu
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-3">
              <Link
                to={`/restaurant/${restaurantId}/add-food`}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Food Item
              </Link>
              <button
                onClick={() => navigate('/my-restaurants')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Back to Restaurants
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white shadow rounded-lg mb-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Availability
              </label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All</option>
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
            <div className="flex items-end">
              <p className="text-sm text-gray-600">
                {filteredFoods.length} item{filteredFoods.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
        </div>

        {/* Food Items Grid */}
        {filteredFoods.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-12 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No food items found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Get started by creating your first food item.
            </p>
            <div className="mt-6">
              <Link
                to={`/restaurant/${restaurantId}/add-food`}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                Add Your First Food Item
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFoods.map((food) => (
              <div key={food._id} className="bg-white shadow-lg rounded-lg overflow-hidden">
                {/* Food Image */}
                <div className="h-48 bg-gray-200 relative">
                  {food.images && food.images.length > 0 ? (
                    <img
                      src={food.images[0].url}
                      alt={food.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        food.isAvailable
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {food.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>

                {/* Food Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {food.name}
                    </h3>
                    <span className="text-lg font-bold text-gray-900">
                      ₹{food.price}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {food.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {food.category}
                    </span>
                    {food.isVegetarian && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Vegetarian
                      </span>
                    )}
                    {food.isVegan && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Vegan
                      </span>
                    )}
                    {food.isGlutenFree && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Gluten Free
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <Link
                      to={`/restaurant/${restaurantId}/edit-food/${food._id}`}
                      className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleToggleAvailability(food._id, food.isAvailable, food.name)}
                      className={`flex-1 inline-flex justify-center items-center px-3 py-2 border rounded-md text-sm font-medium ${
                        food.isAvailable
                          ? 'border-red-300 text-red-700 bg-red-50 hover:bg-red-100'
                          : 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'
                      }`}
                    >
                      {food.isAvailable ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      onClick={() => handleDeleteFood(food._id, food.name)}
                      className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-red-300 rounded-md text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodManagement;