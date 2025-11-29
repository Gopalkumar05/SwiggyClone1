import React from 'react';

const Loader = ({ 
  type = 'spinner', 
  size = 'medium', 
  color = 'primary',
  text = 'Loading...',
  overlay = false,
  fullScreen = false,
  className = ''
}) => {
  // Size classes
  const sizeClasses = {
    small: {
      spinner: 'w-6 h-6',
      dots: 'w-4 h-4',
      text: 'text-sm'
    },
    medium: {
      spinner: 'w-12 h-12',
      dots: 'w-6 h-6',
      text: 'text-base'
    },
    large: {
      spinner: 'w-16 h-16',
      dots: 'w-8 h-8',
      text: 'text-lg'
    }
  };

  // Color classes
  const colorClasses = {
    primary: 'text-orange-500',
    white: 'text-white',
    gray: 'text-gray-500',
    green: 'text-green-500',
    blue: 'text-blue-500'
  };

  // Spinner Loader
  const SpinnerLoader = () => (
    <div className={`${sizeClasses[size].spinner} ${colorClasses[color]} ${className}`}>
      <div className="animate-spin rounded-full border-b-2 border-current w-full h-full"></div>
    </div>
  );

  // Dots Loader
  const DotsLoader = () => (
    <div className={`flex items-center justify-center space-x-1 ${className}`}>
      <div 
        className={`${sizeClasses[size].dots} ${colorClasses[color]} animate-bounce rounded-full`}
        style={{ animationDelay: '0ms' }}
      ></div>
      <div 
        className={`${sizeClasses[size].dots} ${colorClasses[color]} animate-bounce rounded-full`}
        style={{ animationDelay: '150ms' }}
      ></div>
      <div 
        className={`${sizeClasses[size].dots} ${colorClasses[color]} animate-bounce rounded-full`}
        style={{ animationDelay: '300ms' }}
      ></div>
    </div>
  );

  // Bar Loader
  const BarLoader = () => (
    <div className={`w-full ${sizeClasses[size].dots} ${className}`}>
      <div className={`w-full h-1 bg-gray-200 rounded-full overflow-hidden`}>
        <div 
          className={`h-full ${colorClasses[color]} bg-current animate-pulse`}
          style={{ width: '80%' }}
        ></div>
      </div>
    </div>
  );

  // Pulse Loader
  const PulseLoader = () => (
    <div 
      className={`${sizeClasses[size].spinner} ${colorClasses[color]} animate-pulse rounded-full bg-current ${className}`}
    ></div>
  );

  // Card Skeleton (for restaurant/food cards)
  const CardSkeleton = () => (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden animate-pulse ${className}`}>
      <div className="w-full h-48 bg-gray-300"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        <div className="h-3 bg-gray-300 rounded w-2/3"></div>
        <div className="flex justify-between items-center pt-2">
          <div className="h-4 bg-gray-300 rounded w-1/4"></div>
          <div className="h-6 bg-gray-300 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );

  // Restaurant List Skeleton
  const RestaurantListSkeleton = ({ count = 1 }) => (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 border-b border-gray-200 animate-pulse">
          <div className="w-16 h-16 bg-gray-300 rounded-lg flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
            <div className="h-3 bg-gray-300 rounded w-1/4"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
          <div className="w-20 h-6 bg-gray-300 rounded"></div>
        </div>
      ))}
    </div>
  );

  // Food Item Skeleton
  const FoodItemSkeleton = ({ count = 1 }) => (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-4 animate-pulse">
          <div className="flex space-x-4">
            <div className="w-20 h-20 bg-gray-300 rounded-lg flex-shrink-0"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/4"></div>
              <div className="h-6 bg-gray-300 rounded w-1/3"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Text Skeleton
  const TextSkeleton = ({ lines = 3 }) => (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={`h-4 bg-gray-300 rounded animate-pulse ${
            index === lines - 1 ? 'w-3/4' : 'w-full'
          }`}
        ></div>
      ))}
    </div>
  );

  const renderLoader = () => {
    switch (type) {
      case 'spinner':
        return <SpinnerLoader />;
      case 'dots':
        return <DotsLoader />;
      case 'bar':
        return <BarLoader />;
      case 'pulse':
        return <PulseLoader />;
      case 'card-skeleton':
        return <CardSkeleton />;
      case 'restaurant-skeleton':
        return <RestaurantListSkeleton count={4} />;
      case 'food-skeleton':
        return <FoodItemSkeleton count={3} />;
      case 'text-skeleton':
        return <TextSkeleton lines={4} />;
      default:
        return <SpinnerLoader />;
    }
  };

  // Overlay Loader
  if (overlay) {
    return (
      <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ${
        fullScreen ? 'w-screen h-screen' : ''
      }`}>
        <div className="bg-white rounded-lg p-8 flex flex-col items-center space-y-4 min-w-32">
          {renderLoader()}
          {text && (
            <p className={`text-gray-600 ${sizeClasses[size].text} font-medium`}>
              {text}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Full Screen Loader
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50 space-y-4">
        {renderLoader()}
        {text && (
          <p className={`text-gray-600 ${sizeClasses[size].text} font-medium`}>
            {text}
          </p>
        )}
      </div>
    );
  }

  // Inline Loader
  return (
    <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
      {renderLoader()}
      {text && (
        <p className={`text-gray-600 ${sizeClasses[size].text}`}>
          {text}
        </p>
      )}
    </div>
  );
};

// Specific Loader Components for easier use
export const Spinner = (props) => <Loader type="spinner" {...props} />;
export const Dots = (props) => <Loader type="dots" {...props} />;
export const Bar = (props) => <Loader type="bar" {...props} />;
export const Pulse = (props) => <Loader type="pulse" {...props} />;
export const CardSkeletonLoader = (props) => <Loader type="card-skeleton" {...props} />;
export const RestaurantSkeleton = (props) => <Loader type="restaurant-skeleton" {...props} />;
export const FoodSkeleton = (props) => <Loader type="food-skeleton" {...props} />;
export const TextSkeletonLoader = (props) => <Loader type="text-skeleton" {...props} />;

export default Loader;