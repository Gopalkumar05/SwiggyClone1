import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  size = 'medium',
  position = 'center',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  overlayBlur = false,
  overlayOpacity = '50',
  animation = 'scale',
  className = '',
  footer,
  hideOverlay = false
}) => {
  const modalRef = useRef(null);

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (closeOnEscape && event.keyCode === 27) {
        onClose?.();
      }
    };

    if (isOpen && closeOnEscape) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeOnEscape, onClose]);

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose?.();
    }
  };

  // Size classes
  const sizeClasses = {
    small: 'max-w-md',
    medium: 'max-w-lg',
    large: 'max-w-2xl',
    xlarge: 'max-w-4xl',
    full: 'max-w-full mx-4'
  };

  // Position classes
  const positionClasses = {
    center: 'items-center justify-center',
    top: 'items-start justify-center pt-8',
    bottom: 'items-end justify-center pb-8'
  };

  // Animation classes
  const animationClasses = {
    scale: isOpen ? 'animate-scaleIn' : 'animate-scaleOut',
    fade: isOpen ? 'animate-fadeIn' : 'animate-fadeOut',
    slide: isOpen ? 'animate-slideIn' : 'animate-slideOut',
    bounce: isOpen ? 'animate-bounceIn' : 'animate-bounceOut',
    none: ''
  };

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      {!hideOverlay && (
        <div 
          className={`fixed inset-0 bg-black transition-opacity duration-300 ${
            isOpen ? `opacity-${overlayOpacity}` : 'opacity-0'
          } ${overlayBlur ? 'backdrop-blur-sm' : ''}`}
          onClick={handleOverlayClick}
        />
      )}
      
      {/* Modal Container */}
      <div 
        className={`fixed inset-0 flex ${positionClasses[position]} p-4 transition-all duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleOverlayClick}
      >
        <div 
          ref={modalRef}
          className={`bg-white rounded-lg shadow-xl w-full ${sizeClasses[size]} ${
            animationClasses[animation]
          } transform transition-all duration-300 ${
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          } ${className}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              {title && (
                <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
              )}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-full hover:bg-gray-100"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

// Pre-built Modal Types

// Confirmation Modal
export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger", // 'danger', 'warning', 'info', 'success'
  isLoading = false
}) => {
  const variantClasses = {
    danger: 'bg-red-500 hover:bg-red-600 focus:ring-red-500',
    warning: 'bg-orange-500 hover:bg-orange-600 focus:ring-orange-500',
    info: 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-500',
    success: 'bg-green-500 hover:bg-green-600 focus:ring-green-500'
  };

  const footer = (
    <div className="flex justify-end space-x-3">
      <button
        onClick={onClose}
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
      >
        {cancelText}
      </button>
      <button
        onClick={onConfirm}
        disabled={isLoading}
        className={`px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 ${variantClasses[variant]}`}
      >
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Processing...</span>
          </div>
        ) : (
          confirmText
        )}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={footer}
      size="small"
    >
      <p className="text-gray-600">{message}</p>
    </Modal>
  );
};

// Alert Modal
export const AlertModal = ({
  isOpen,
  onClose,
  title,
  message,
  type = 'info', // 'info', 'success', 'warning', 'error'
  buttonText = "OK"
}) => {
  const typeIcons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌'
  };

  const typeColors = {
    info: 'text-blue-500',
    success: 'text-green-500',
    warning: 'text-orange-500',
    error: 'text-red-500'
  };

  const footer = (
    <div className="flex justify-end">
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
      >
        {buttonText}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={footer}
      size="small"
    >
      <div className="flex items-start space-x-3">
        <span className={`text-2xl ${typeColors[type]}`}>
          {typeIcons[type]}
        </span>
        <p className="text-gray-600 flex-1">{message}</p>
      </div>
    </Modal>
  );
};

// Food Item Modal (for restaurant menu)
export const FoodItemModal = ({
  isOpen,
  onClose,
  foodItem,
  onAddToCart,
  isLoading = false
}) => {
  if (!foodItem) return null;

  const footer = (
    <div className="flex items-center justify-between">
      <div className="text-lg font-bold text-gray-900">
        ₹{foodItem.discountPrice || foodItem.price}
        {foodItem.discountPrice && (
          <span className="ml-2 text-sm text-gray-500 line-through">
            ₹{foodItem.price}
          </span>
        )}
      </div>
      <button
        onClick={() => onAddToCart(foodItem)}
        disabled={isLoading}
        className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 transition-colors duration-200"
      >
        {isLoading ? 'Adding...' : 'Add to Cart'}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="medium"
      footer={footer}
    >
      <div className="space-y-4">
        <img
          src={foodItem.images?.[0] || '/default-food.jpg'}
          alt={foodItem.name}
          className="w-full h-48 object-cover rounded-lg"
        />
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{foodItem.name}</h3>
          <p className="text-gray-600 mt-1">{foodItem.description}</p>
        </div>
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span className={`px-2 py-1 rounded ${foodItem.isVeg ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {foodItem.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
          </span>
          <span>⭐ {foodItem.rating || 'New'}</span>
        </div>
      </div>
    </Modal>
  );
};

// Location Selection Modal
export const LocationModal = ({
  isOpen,
  onClose,
  onLocationSelect,
  currentLocation
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  
  const popularLocations = [
    'Connaught Place, New Delhi',
    'Cyber City, Gurgaon',
    'Bandra West, Mumbai',
    'Jayanagar, Bangalore',
    'Salt Lake, Kolkata'
  ];

  const footer = (
    <div className="flex justify-end space-x-3">
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
      >
        Cancel
      </button>
      <button
        onClick={() => onLocationSelect(currentLocation)}
        className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-md hover:bg-orange-600"
      >
        Use Current Location
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Select Delivery Location"
      footer={footer}
      size="medium"
    >
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for area, street name..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
          />
          <div className="absolute right-3 top-3 text-gray-400">
            🔍
          </div>
        </div>

        {/* Popular Locations */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Popular Locations</h4>
          <div className="space-y-2">
            {popularLocations.map((location, index) => (
              <button
                key={index}
                onClick={() => onLocationSelect(location)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-gray-400">📍</span>
                  <span className="text-gray-700">{location}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

// Custom hook for modal management
export const useModal = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen(!isOpen);

  return {
    isOpen,
    open,
    close,
    toggle
  };
};

export default Modal;