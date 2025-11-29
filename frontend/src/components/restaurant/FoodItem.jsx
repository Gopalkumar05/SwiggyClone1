
import React, { useState } from 'react';
import { useCart } from '../../Context/CartContext';

const FoodItem = ({ food, restaurant, onAddToCart }) => {
  const { addToCart, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    addToCart(food, restaurant);
    if (onAddToCart) {
      onAddToCart(food);
    }
  };

  const handleIncrement = () => {
    addToCart(food, restaurant);
  };

  const handleDecrement = () => {
    // You'll need to implement decrement logic in your cart context
    // For now, we'll just use the addToCart with negative quantity
    console.log('Decrement logic to be implemented');
  };

  const currentQuantity = getItemQuantity ? getItemQuantity(food._id) : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Food Image */}
        <div className="w-24 h-24 flex-shrink-0">
          <img
            src={food.images && food.images[0]?.path 
              ? `http://localhost:5000${food.images[0].path}`
              : '/default-food.jpg'
            }
            alt={food.name}
            className="w-full h-full object-cover rounded-lg"
            onError={(e) => {
              e.target.src = '/default-food.jpg';
            }}
          />
        </div>

        {/* Food Details */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{food.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{food.description}</p>
              
              <div className="flex items-center gap-4 mb-3">
                <span className="text-lg font-bold text-gray-900">
                  ₹{food.discountPrice || food.price}
                </span>
                {food.discountPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    ₹{food.price}
                  </span>
                )}
                {food.discountPrice && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {Math.round(((food.price - food.discountPrice) / food.price) * 100)}% OFF
                  </span>
                )}
              </div>

              {food.rating && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded">
                    <span>⭐</span>
                    <span className="ml-1">{food.rating}</span>
                  </span>
                  {food.totalOrders && (
                    <span>{food.totalOrders}+ orders</span>
                  )}
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <div className="flex-shrink-0">
              {food.isAvailable ? (
                currentQuantity > 0 ? (
                  <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                    <button 
                      onClick={handleDecrement}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-orange-200 hover:bg-orange-300"
                    >
                      -
                    </button>
                    <span className="font-medium">{currentQuantity}</span>
                    <button 
                      onClick={handleIncrement}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-orange-200 hover:bg-orange-300"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
                  >
                    ADD +
                  </button>
                )
              ) : (
                <span className="text-red-600 text-sm font-medium">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Veg/Non-Veg Indicator */}
          {food.isVeg !== undefined && (
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-4 h-4 border-2 rounded-sm ${
                food.isVeg 
                  ? 'border-green-600 bg-green-100' 
                  : 'border-red-600 bg-red-100'
              }`}>
                <div className={`w-2 h-2 rounded-full mx-auto mt-0.5 ${
                  food.isVeg ? 'bg-green-600' : 'bg-red-600'
                }`}></div>
              </div>
              <span className="text-xs text-gray-600">
                {food.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodItem;