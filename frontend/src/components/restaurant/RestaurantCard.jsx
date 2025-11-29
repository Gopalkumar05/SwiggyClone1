

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import { useRestaurant } from '../../Context/RestaurantContext';

// Image URL helper function
const getImageUrl = (imagePath) => {
  if (!imagePath) return '/default-restaurant.jpg';
  
  console.log('🖼️ Original image path:', imagePath);
  
  // Complete URL
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Backend se aane wala relative path
  if (imagePath.startsWith('/uploads/')) {
    const fullUrl = `http://localhost:5000${imagePath}`;
    console.log('🔗 Converted to:', fullUrl);
    return fullUrl;
  }
  
  // Agar direct filename hai
  if (imagePath.includes('.') && !imagePath.startsWith('/')) {
    const fullUrl = `http://localhost:5000/uploads/restaurants/${imagePath}`;
    console.log('📁 Filename converted to:', fullUrl);
    return fullUrl;
  }
  
  console.log('❌ Using default image');
  return '/default-restaurant.jpg';
};

const RestaurantCard = ({ restaurant }) => {
  const { user } = useAuth();
  const { toggleFavorite } = useRestaurant();
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const {
    _id,
    name,
    cuisine,
    images = [],
    rating,
    totalRatings,
    deliveryTime,
    deliveryCharge,
    minOrderAmount,
    address,
    isOpen,
    isActive,
    features
  } = restaurant;

  // Check if restaurant is favorite
  useEffect(() => {
    if (user && restaurant.isFavorite !== undefined) {
      setIsFavorite(restaurant.isFavorite);
    }
  }, [user, restaurant.isFavorite]);

  // Get current image URL
  const getCurrentImageUrl = () => {
    if (imageError) return '/default-restaurant.jpg';
    
    if (images.length === 0) {
      return '/default-restaurant.jpg';
    }
    
    const currentImage = images[currentImageIndex];
    if (!currentImage) return '/default-restaurant.jpg';
    
    // Handle both object format {url: string} and direct string
    const imageUrl = typeof currentImage === 'string' ? currentImage : currentImage.url;
    return getImageUrl(imageUrl);
  };

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      const event = new CustomEvent('showToast', {
        detail: {
          message: 'Please login to add favorites',
          type: 'info'
        }
      });
      window.dispatchEvent(event);
      return;
    }

    try {
      await toggleFavorite(_id);
      setIsFavorite(!isFavorite);
      
      const event = new CustomEvent('showToast', {
        detail: {
          message: !isFavorite ? 'Added to favorites!' : 'Removed from favorites!',
          type: 'success'
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleImageLoad = () => {
    console.log('✅ Image loaded successfully:', getCurrentImageUrl());
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    console.error('❌ Image failed to load:', getCurrentImageUrl());
    setImageError(true);
    setImageLoaded(true);
    
    // Try next image if available
    if (images.length > currentImageIndex + 1) {
      setCurrentImageIndex(prev => prev + 1);
      setImageLoaded(false);
    }
  };

  // Calculate delivery time with variability
  const getDeliveryTime = () => {
    if (!deliveryTime) return '30-45 min';
    const { min, max } = deliveryTime;
    return `${min}-${max} min`;
  };

  // Format rating display
  const getRatingDisplay = () => {
    if (!rating || rating === 0) return { text: 'New', color: 'bg-blue-500' };
    if (rating >= 4.0) return { text: rating, color: 'bg-green-600' };
    if (rating >= 3.0) return { text: rating, color: 'bg-yellow-500' };
    return { text: rating, color: 'bg-orange-500' };
  };

  // Get random offer
  const getRandomOffer = () => {
    const offers = [
      '🎁 50% off up to ₹100',
      '🔥 Flat ₹75 off',
      '💫 Buy 1 Get 1 Free',
      '🚚 Free delivery',
      '⭐ 30% off on orders above ₹299'
    ];
    return offers[Math.floor(Math.random() * offers.length)];
  };

  const ratingDisplay = getRatingDisplay();
  const isRestaurantOpen = isOpen && isActive;
  const offer = getRandomOffer();
  const currentImageUrl = getCurrentImageUrl();

  return (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/restaurant/${_id}`} className="block">
        {/* Restaurant Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200">
          {/* Loading Skeleton */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-pulse bg-gray-300 w-full h-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          )}
          
          {/* Main Image */}
          <img
            src={currentImageUrl}
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            } ${imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
          
          {/* Fallback for image error */}
          {(imageError || images.length === 0) && imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="w-12 h-12 mx-auto mb-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="text-sm font-medium">{name}</span>
              </div>
            </div>
          )}
          
          {/* Overlay for closed restaurants */}
          {!isRestaurantOpen && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-10">
              <div className="text-center text-white p-4">
                <div className="text-2xl mb-2">🚫</div>
                <span className="font-semibold text-lg block">Closed</span>
                <span className="text-sm opacity-90 mt-1">
                  {restaurant.openingHours?.open ? `Opens at ${restaurant.openingHours.open}` : 'Currently unavailable'}
                </span>
              </div>
            </div>
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Image Counter (if multiple images) */}
          {images.length > 1 && (
            <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
              📷 {currentImageIndex + 1}/{images.length}
            </div>
          )}

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {features?.pureVeg && (
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                🥬 Pure Veg
              </span>
            )}
            {features?.offersTakeaway && (
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                🥡 Takeaway
              </span>
            )}
          </div>

          {/* Favorite Button */}
          <button 
            onClick={handleFavoriteClick}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-20 ${
              isFavorite 
                ? 'bg-red-500 text-white transform scale-110' 
                : 'bg-white text-gray-600 hover:bg-red-50 hover:scale-110'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg 
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-current' : 'group-hover:text-red-500'
              }`}
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Quick Info Overlay */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex justify-between items-center text-white text-sm">
              <span className="bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs">
                🕒 {getDeliveryTime()}
              </span>
              <span className="bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs">
                🚚 ₹{deliveryCharge || 0}
              </span>
            </div>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="p-4">
          {/* Name and Cuisine */}
          <div className="mb-3">
            <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 group-hover:text-orange-600 transition-colors">
              {name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-1">
              {Array.isArray(cuisine) ? cuisine.join(', ') : cuisine || 'Various cuisines'}
            </p>
          </div>

          {/* Rating and Info Row */}
          <div className="flex items-center justify-between text-sm mb-3">
            <div className="flex items-center space-x-2">
              {/* Rating Badge */}
              <span className={`${ratingDisplay.color} text-white px-2 py-1 rounded-full flex items-center text-xs font-semibold`}>
                <span className="mr-1">⭐</span>
                {ratingDisplay.text}
                {rating > 0 && totalRatings > 0 && (
                  <span className="ml-1">({totalRatings})</span>
                )}
              </span>
              
              {/* Delivery Time */}
              <span className="text-gray-600 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {getDeliveryTime()}
              </span>
            </div>

            {/* Delivery Charge */}
            <span className="text-gray-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              ₹{deliveryCharge || 0}
            </span>
          </div>

          {/* Address and Additional Info */}
          <div className="mb-3">
            <p className="text-gray-500 text-xs line-clamp-1 flex items-center">
              <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {address?.street || address?.city || 'Address not available'}
            </p>
            
            {minOrderAmount > 0 && (
              <p className="text-gray-500 text-xs mt-1 flex items-center">
                <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                Min order: ₹{minOrderAmount}
              </p>
            )}
          </div>

          {/* Offers and Promotions */}
          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-orange-600 text-xs font-medium bg-orange-50 px-2 py-1 rounded-full">
                {offer}
              </span>
              
              {/* Quick Action Button */}
              {isRestaurantOpen && (
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = `/restaurant/${_id}`;
                  }}
                  className="text-xs bg-orange-500 text-white px-3 py-1 rounded-full hover:bg-orange-600 transition-colors transform group-hover:scale-105"
                >
                  Order Now
                </button>
              )}
            </div>
          </div>

          {/* Hover Actions */}
          <div className={`mt-3 pt-3 border-t border-gray-100 transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'
          }`}>
            <div className="flex justify-between text-xs text-gray-500">
              <button 
                onClick={handleFavoriteClick}
                className="hover:text-orange-600 transition-colors flex items-center"
              >
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {isFavorite ? 'Unfavorite' : 'Favorite'}
              </button>
              <button className="hover:text-orange-600 transition-colors flex items-center">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
              <Link 
                to={`/restaurant/${_id}`}
                className="hover:text-orange-600 transition-colors flex items-center"
              >
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View
              </Link>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default RestaurantCard;