import React from 'react';
import Loader, { 
  Spinner, 
  Dots, 
  CardSkeletonLoader, 
  RestaurantSkeleton,
  FoodSkeleton 
} from './Loader';

// Example usage in components
const ExampleComponent = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Basic Spinner */}
      <div>
        <h3>Basic Spinners</h3>
        <div className="flex space-x-4 items-center">
          <Loader type="spinner" size="small" />
          <Loader type="spinner" size="medium" />
          <Loader type="spinner" size="large" />
        </div>
      </div>

      {/* Different Loader Types */}
      <div>
        <h3>Loader Types</h3>
        <div className="flex space-x-4 items-center">
          <Loader type="spinner" text="Loading..." />
          <Loader type="dots" text="Processing..." />
          <Loader type="bar" text="Uploading..." />
          <Loader type="pulse" text="Please wait..." />
        </div>
      </div>

      {/* Skeleton Loaders */}
      <div>
        <h3>Skeleton Loaders</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <CardSkeletonLoader />
          <CardSkeletonLoader />
          <CardSkeletonLoader />
        </div>
      </div>

      {/* Restaurant List Skeleton */}
      <div>
        <h3>Restaurant List Loading</h3>
        <RestaurantSkeleton count={4} />
      </div>

      {/* Food Items Skeleton */}
      <div>
        <h3>Food Items Loading</h3>
        <FoodSkeleton count={3} />
      </div>

      {/* Overlay Loader */}
      <div>
        <h3>Overlay Loader</h3>
        <button 
          className="bg-orange-500 text-white px-4 py-2 rounded"
          onClick={() => {/* Show overlay */}}
        >
          Show Overlay
        </button>
      </div>

      {/* Individual Components */}
      <div>
        <h3>Individual Loader Components</h3>
        <div className="flex space-x-4 items-center">
          <Spinner size="small" color="primary" />
          <Dots size="medium" color="blue" />
          <CardSkeletonLoader />
        </div>
      </div>
    </div>
  );
};

export default ExampleComponent;