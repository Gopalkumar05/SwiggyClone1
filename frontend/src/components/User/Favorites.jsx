import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader, { RestaurantSkeleton } from '../common/Loader';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockFavorites = [
            {
              _id: '1',
              name: 'Burger King',
              cuisine: ['Burgers', 'American', 'Fast Food'],
              images: ['/burger-king.jpg'],
              rating: 4.2,
              totalRatings: 1250,
              deliveryTime: { min: 25, max: 40 },
              deliveryCharge: 30,
              isOpen: true,
              isFavorite: true
            },
            {
              _id: '2',
              name: 'Domino\'s Pizza',
              cuisine: ['Pizza', 'Italian', 'Fast Food'],
              images: ['/dominos.jpg'],
              rating: 4.1,
              totalRatings: 980,
              deliveryTime: { min: 30, max: 45 },
              deliveryCharge: 25,
              isOpen: true,
              isFavorite: true
            },
            {
              _id: '3',
              name: 'Bikanervala',
              cuisine: ['North Indian', 'Sweets', 'Vegetarian'],
              images: ['/bikanervala.jpg'],
              rating: 4.3,
              totalRatings: 2100,
              deliveryTime: { min: 35, max: 50 },
              deliveryCharge: 40,
              isOpen: false,
              isFavorite: true
            }
          ];
          setFavorites(mockFavorites);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching favorites:', error);
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  const removeFromFavorites = (restaurantId) => {
    setFavorites(prev => prev.filter(fav => fav._id !== restaurantId));
  };

  const filteredFavorites = favorites.filter(favorite => {
    if (filter === 'all') return true;
    if (filter === 'open') return favorite.isOpen;
    if (filter === 'closed') return !favorite.isOpen;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RestaurantSkeleton count={6} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
          <p className="text-gray-600 mt-2">Your favorite restaurants for quick ordering</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'open', 'closed'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
                  filter === status
                    ? 'bg-orange-100 text-orange-700 border border-orange-500'
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-orange-500'
                }`}
              >
                {status === 'all' ? 'All Favorites' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites Grid */}
        {filteredFavorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">❤️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {filter === 'all' ? 'No favorites yet' : `No ${filter} favorites`}
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "You haven't added any restaurants to your favorites yet."
                : `You don't have any ${filter} restaurants in your favorites.`
              }
            </p>
            <Link
              to="/restaurants"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
            >
              Explore Restaurants
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFavorites.map(restaurant => (
              <div key={restaurant._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <Link to={`/restaurant/${restaurant._id}`}>
                  {/* Restaurant Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={restaurant.images[0] || '/default-restaurant.jpg'}
                      alt={restaurant.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {!restaurant.isOpen && (
                      <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                        <span className="text-white font-semibold text-lg bg-red-500 px-3 py-1 rounded">
                          Closed
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Restaurant Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg text-gray-900 truncate flex-1 mr-2">
                        {restaurant.name}
                      </h3>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          removeFromFavorites(restaurant._id);
                        }}
                        className="text-red-500 hover:text-red-700 transition-colors flex-shrink-0"
                        title="Remove from favorites"
                      >
                        ❤️
                      </button>
                    </div>

                    <p className="text-gray-600 text-sm mb-2 truncate">
                      {restaurant.cuisine.join(', ')}
                    </p>

                    {/* Rating and Delivery Info */}
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <div className="flex items-center space-x-1">
                        <span className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded">
                          <span className="text-xs">⭐</span>
                          <span className="ml-1 font-medium">{restaurant.rating}</span>
                        </span>
                        <span>({restaurant.totalRatings})</span>
                      </div>
                      <span>•</span>
                      <span>{restaurant.deliveryTime.min}-{restaurant.deliveryTime.max} mins</span>
                    </div>

                    {/* Delivery Charge */}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">
                        ₹{restaurant.deliveryCharge} delivery
                      </span>
                      {!restaurant.isOpen && (
                        <span className="text-red-600 text-sm font-medium">
                          Currently closed
                        </span>
                      )}
                    </div>
                  </div>
                </Link>

                {/* Quick Action Button */}
                <div className="px-4 pb-4">
                  {restaurant.isOpen ? (
                    <Link
                      to={`/restaurant/${restaurant._id}`}
                      className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-medium text-center block"
                    >
                      Order Now
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-lg cursor-not-allowed font-medium"
                    >
                      Currently Closed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Statistics */}
        {favorites.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-2xl font-bold text-orange-600">{favorites.length}</div>
              <div className="text-gray-600 text-sm mt-1">Total Favorites</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {favorites.filter(f => f.isOpen).length}
              </div>
              <div className="text-gray-600 text-sm mt-1">Currently Open</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(favorites.reduce((acc, f) => acc + f.rating, 0) / favorites.length * 10) / 10}
              </div>
              <div className="text-gray-600 text-sm mt-1">Average Rating</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(favorites.reduce((acc, f) => acc + f.deliveryTime.min, 0) / favorites.length)}
              </div>
              <div className="text-gray-600 text-sm mt-1">Avg. Delivery Time</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;