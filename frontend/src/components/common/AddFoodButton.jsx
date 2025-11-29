// components/common/AddFoodButton.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import { useRestaurant } from '../../Context/RestaurantContext';

const AddFoodButton = ({ restaurantId, variant = 'default', children }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userRestaurants } = useRestaurant();

  const handleAddFood = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (restaurantId) {
      // Direct navigation for specific restaurant
      navigate(`/restaurant/${restaurantId}/add-food`);
    } else if (userRestaurants && userRestaurants.length === 1) {
      // Direct navigation for single restaurant
      navigate(`/restaurant/${userRestaurants[0]._id}/add-food`);
    } else if (userRestaurants && userRestaurants.length > 1) {
      // Show selection for multiple restaurants
      navigate('/add-food');
    } else {
      // No restaurants - create one first
      navigate('/add-restaurant');
    }
  };

  const getButtonClass = () => {
    switch (variant) {
      case 'primary':
        return 'bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium';
      case 'secondary':
        return 'bg-white text-green-600 border border-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors font-medium';
      case 'outline':
        return 'bg-transparent text-green-600 border border-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors font-medium';
      case 'small':
        return 'bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-sm font-medium';
      default:
        return 'bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium';
    }
  };

  return (
    <button 
      onClick={handleAddFood}
      className={`inline-flex items-center ${getButtonClass()}`}
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
      {children || 'Add Food Item'}
    </button>
  );
};

export default AddFoodButton;