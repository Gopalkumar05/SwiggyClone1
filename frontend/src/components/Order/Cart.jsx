import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal, getCartCount } = useCart();
  const { user } = useAuth();

  const handleQuantityChange = (foodId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(foodId);
    } else {
      updateQuantity(foodId, newQuantity);
    }
  };

  const deliveryCharge = 30;
  const tax = getCartTotal() * 0.05; // 5% tax
  const finalAmount = getCartTotal() + deliveryCharge + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some delicious items from restaurants to get started!</p>
            <Link
              to="/restaurants"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
            >
              Browse Restaurants
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get unique restaurants in cart
  const restaurants = [...new Set(cartItems.map(item => item.restaurant._id))];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Cart ({getCartCount()} items)</h1>
          <p className="text-gray-600 mt-2">Items from {restaurants.length} restaurant(s)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              {cartItems.map((item) => (
                <div key={`${item.food._id}-${item.restaurant._id}`} className="border-b border-gray-200 last:border-b-0">
                  <div className="p-6">
                    <div className="flex gap-4">
                      {/* Food Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{item.food.name}</h3>
                            <p className="text-gray-600 text-sm mt-1">₹{item.food.discountPrice || item.food.price}</p>
                            <p className="text-gray-500 text-xs mt-1">{item.restaurant.name}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.food._id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            🗑️
                          </button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => handleQuantityChange(item.food._id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                            >
                              -
                            </button>
                            <span className="font-medium text-gray-900 w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.food._id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                            >
                              +
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">
                              ₹{((item.food.discountPrice || item.food.price) * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Food Image */}
                      <div className="w-20 h-20 flex-shrink-0">
                        <img
                          src={item.food.images?.[0] || '/default-food.jpg'}
                          alt={item.food.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-medium text-sm"
              >
                Clear Entire Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm sticky top-8">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                
                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Item Total</span>
                    <span>₹{getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Charge</span>
                    <span>₹{deliveryCharge.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (5%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold">
                    <span>Grand Total</span>
                    <span>₹{finalAmount.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                {user ? (
                  <Link
                    to="/checkout"
                    className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-medium text-center block"
                  >
                    Proceed to Checkout
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    state={{ from: '/cart' }}
                    className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-medium text-center block"
                  >
                    Login to Checkout
                  </Link>
                )}

                {/* Security Badge */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500 flex items-center justify-center">
                    <span className="mr-1">🔒</span>
                    Secure checkout guaranteed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;