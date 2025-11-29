import React, { useState } from 'react';
import Modal, { 
  ConfirmationModal, 
  AlertModal, 
  FoodItemModal, 
  LocationModal,
  useModal 
} from './Modal';

const ExampleUsage = () => {
  const [selectedFood, setSelectedFood] = useState(null);
  
  // Using custom hook
  const { isOpen, open, close } = useModal();
  
  // For confirmation modal
  const [showConfirm, setShowConfirm] = useState(false);
  
  // For location modal
  const [showLocation, setShowLocation] = useState(false);

  const handleAddToCart = (foodItem) => {
    console.log('Adding to cart:', foodItem);
    // Add to cart logic
    setSelectedFood(null);
  };

  const handleDelete = () => {
    console.log('Item deleted');
    setShowConfirm(false);
  };

  const handleLocationSelect = (location) => {
    console.log('Location selected:', location);
    setShowLocation(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Basic Modal */}
      <button 
        onClick={open}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Open Basic Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={close}
        title="Basic Modal"
        size="medium"
      >
        <p>This is a basic modal content.</p>
      </Modal>

      {/* Confirmation Modal */}
      <button 
        onClick={() => setShowConfirm(true)}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Delete Item
      </button>

      <ConfirmationModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Item"
        message="Are you sure you want to delete this item? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />

      {/* Food Item Modal */}
      <button 
        onClick={() => setSelectedFood({
          id: 1,
          name: 'Butter Chicken',
          description: 'Creamy and delicious butter chicken with naan',
          price: 450,
          discountPrice: 399,
          isVeg: false,
          rating: 4.5,
          images: ['/butter-chicken.jpg']
        })}
        className="bg-orange-500 text-white px-4 py-2 rounded"
      >
        View Food Item
      </button>

      <FoodItemModal
        isOpen={!!selectedFood}
        onClose={() => setSelectedFood(null)}
        foodItem={selectedFood}
        onAddToCart={handleAddToCart}
      />

      {/* Location Modal */}
      <button 
        onClick={() => setShowLocation(true)}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Change Location
      </button>

      <LocationModal
        isOpen={showLocation}
        onClose={() => setShowLocation(false)}
        onLocationSelect={handleLocationSelect}
        currentLocation="Current Location"
      />

      {/* Alert Modal */}
      <button 
        onClick={() => AlertModal.open({
          title: 'Success!',
          message: 'Your order has been placed successfully.',
          type: 'success'
        })}
        className="bg-purple-500 text-white px-4 py-2 rounded"
      >
        Show Success Alert
      </button>
    </div>
  );
};

export default ExampleUsage;