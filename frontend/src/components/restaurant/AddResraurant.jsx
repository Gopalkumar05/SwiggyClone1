

import React, { useState } from 'react';
import { useRestaurant } from '../../Context/RestaurantContext';
import { useNavigate } from 'react-router-dom';

const AddRestaurant = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisine: [],
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      location: {
        type: 'Point',
        coordinates: [0, 0]
      }
    },
    contact: {
      phone: '',
      email: ''
    },
    openingHours: {
      open: '09:00',
      close: '23:00'
    },
    deliveryTime: {
      min: 30,
      max: 45
    },
    deliveryCharge: 0,
    minOrderAmount: 0,
    isOpen: true,
    isActive: true,
    features: {
      pureVeg: false,
      offersDelivery: true,
      offersTakeaway: false,
      hasParking: false,
      hasWifi: false
    }
  });

  const [cuisineInput, setCuisineInput] = useState('');
  const [images, setImages] = useState([]);
  const [validationErrors, setValidationErrors] = useState({});
  const { createRestaurant, loading } = useRestaurant();
  const navigate = useNavigate();

  // Validation function
  const validateForm = () => {
    const errors = {};

    // Required fields validation
    if (!formData.name.trim()) {
      errors.name = 'Restaurant name is required';
    } else if (formData.name.trim().length < 3) {
      errors.name = 'Restaurant name must be at least 3 characters';
    }

    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters';
    }

    if (formData.cuisine.length === 0) {
      errors.cuisine = 'At least one cuisine type is required';
    }

    if (!formData.address.street.trim()) {
      errors.street = 'Street address is required';
    } else if (formData.address.street.trim().length < 10) {
      errors.street = 'Street address must be at least 10 characters';
    }

    if (!formData.address.city.trim()) {
      errors.city = 'City is required';
    }

    if (!formData.address.state.trim()) {
      errors.state = 'State is required';
    }

    if (!formData.address.pincode.trim()) {
      errors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.address.pincode)) {
      errors.pincode = 'Pincode must be 6 digits';
    }

    if (!formData.contact.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.contact.phone)) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.contact.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.contact.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (formData.deliveryTime.min < 10 || formData.deliveryTime.min > 120) {
      errors.deliveryMin = 'Minimum delivery time must be between 10 and 120 minutes';
    }

    if (formData.deliveryTime.max < 15 || formData.deliveryTime.max > 180) {
      errors.deliveryMax = 'Maximum delivery time must be between 15 and 180 minutes';
    }

    if (formData.deliveryTime.min >= formData.deliveryTime.max) {
      errors.deliveryTime = 'Minimum time must be less than maximum time';
    }

    if (formData.deliveryCharge < 0) {
      errors.deliveryCharge = 'Delivery charge cannot be negative';
    }

    if (formData.minOrderAmount < 0) {
      errors.minOrderAmount = 'Minimum order amount cannot be negative';
    }

    // Image validation (optional for now)
    if (images.length === 0) {
      errors.images = 'At least one image is recommended';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Handle checkbox inputs
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
      return;
    }

    // Handle nested objects with dot notation
    if (name.includes('.')) {
      const keys = name.split('.');
      
      setFormData(prev => {
        const newData = JSON.parse(JSON.stringify(prev));
        let current = newData;
        
        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) {
            current[keys[i]] = {};
          }
          current = current[keys[i]];
        }
        
        const finalValue = type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value;
        current[keys[keys.length - 1]] = finalValue;
        
        return newData;
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value
      }));
    }

    // Clear validation errors when user types
    const fieldName = name.split('.')[0];
    if (validationErrors[fieldName]) {
      setValidationErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const addCuisine = () => {
    if (cuisineInput.trim() && !formData.cuisine.includes(cuisineInput.trim())) {
      setFormData(prev => ({
        ...prev,
        cuisine: [...prev.cuisine, cuisineInput.trim()]
      }));
      setCuisineInput('');
      
      if (validationErrors.cuisine) {
        setValidationErrors(prev => ({
          ...prev,
          cuisine: ''
        }));
      }
    }
  };

  const removeCuisine = (index) => {
    setFormData(prev => ({
      ...prev,
      cuisine: prev.cuisine.filter((_, i) => i !== index)
    }));
  };

  const handleImageChange = (e) => {
    const selectedImages = Array.from(e.target.files);
    setImages(selectedImages);
    
    if (validationErrors.images && selectedImages.length > 0) {
      setValidationErrors(prev => ({
        ...prev,
        images: ''
      }));
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
    
  //   console.log('🔄 Form submission started');
  //   console.log('📝 Current formData:', formData);
  //   console.log('📷 Selected images:', images);
    
  //   const isValid = validateForm();
  //   console.log('✅ Form validation result:', isValid);
    
  //   if (!isValid) {
  //     console.log('❌ Form validation failed:', validationErrors);
  //     return;
  //   }

  //   try {
  //     console.log('📤 Submitting restaurant data with images...');
      
  //     // CORRECTED: Pass both formData and images to the context
  //     const response = await createRestaurant(formData, images);
      
  //     console.log('✅ Restaurant created successfully:', response);
      
  //     alert('Restaurant created successfully!');
  //     navigate('/my-restaurants');
      
  //   } catch (error) {
  //     console.error('💥 Error in handleSubmit:', error);
  //     console.error('🔍 Error details:', {
  //       message: error.message,
  //       stack: error.stack
  //     });
  //     alert(`Error: ${error.message}`);
  //   }
  // };


  // AddRestaurant.js - handleSubmit function mein cuisine check karein
const handleSubmit = async (e) => {
  e.preventDefault();
  
  console.log('🔄 Form submission started');
  console.log('📝 Current formData:', formData);
  console.log('📷 Selected images:', images);
  
  // ✅ FIX: Cuisine ko double check karein
  if (formData.cuisine.length === 0) {
    setValidationErrors(prev => ({
      ...prev,
      cuisine: 'At least one cuisine type is required'
    }));
    alert('Please add at least one cuisine type');
    return;
  }
  
  const isValid = validateForm();
  console.log('✅ Form validation result:', isValid);
  
  if (!isValid) {
    console.log('❌ Form validation failed:', validationErrors);
    return;
  }

  try {
    console.log('📤 Submitting restaurant data with images...');
    
    // ✅ FIX: Cuisine data ko properly pass karein
    const submissionData = {
      ...formData,
      cuisine: formData.cuisine // Ensure it's an array
    };
    
    const response = await createRestaurant(submissionData, images);
    
    console.log('✅ Restaurant created successfully:', response);
    
    alert('Restaurant created successfully!');
    navigate('/my-restaurants');
    
  } catch (error) {
    console.error('💥 Error in handleSubmit:', error);
    console.error('🔍 Error details:', {
      message: error.message,
      stack: error.stack
    });
    alert(`Error: ${error.message}`);
  }
};

  // Preview selected images
  const renderImagePreviews = () => {
    if (images.length === 0) return null;

    return (
      <div className="mt-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Selected Images:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative border rounded-lg overflow-hidden">
              <img
                src={URL.createObjectURL(image)}
                alt={`Preview ${index + 1}`}
                className="w-full h-24 object-cover"
              />
              <button
                type="button"
                onClick={() => setImages(prev => prev.filter((_, i) => i !== index))}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Add Your Restaurant
          </h1>
          <p className="text-lg text-gray-600">
            Create your restaurant profile and start serving delicious food
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 space-y-8">
            {/* Basic Information Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Basic Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Restaurant Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                      validationErrors.name ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter restaurant name"
                  />
                  {validationErrors.name && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                      validationErrors.description ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Describe your restaurant, specialties, and ambiance"
                  />
                  {validationErrors.description && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.description}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuisine Types *
                  </label>
                  <div className="flex space-x-2 mb-3">
                    <input
                      type="text"
                      value={cuisineInput}
                      onChange={(e) => setCuisineInput(e.target.value)}
                      placeholder="Add cuisine (e.g., Indian, Chinese)"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCuisine())}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200"
                    />
                    <button 
                      type="button" 
                      onClick={addCuisine}
                      className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition duration-200"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.cuisine.map((cuisine, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800"
                      >
                        {cuisine}
                        <button 
                          type="button" 
                          onClick={() => removeCuisine(index)}
                          className="ml-2 text-orange-600 hover:text-orange-800 focus:outline-none"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  {validationErrors.cuisine && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.cuisine}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Address Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="address.street"
                    value={formData.address.street}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                      validationErrors.street ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter complete street address"
                  />
                  {validationErrors.street && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.street}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="address.city"
                      value={formData.address.city}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.city ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="City"
                    />
                    {validationErrors.city && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      name="address.state"
                      value={formData.address.state}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.state ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="State"
                    />
                    {validationErrors.state && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.state}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      name="address.pincode"
                      value={formData.address.pincode}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.pincode ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Pincode"
                      maxLength="6"
                    />
                    {validationErrors.pincode && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.pincode}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Contact Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="contact.phone"
                    value={formData.contact.phone}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                      validationErrors.phone ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter phone number"
                    maxLength="10"
                  />
                  {validationErrors.phone && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="contact.email"
                    value={formData.contact.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                      validationErrors.email ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter email address"
                  />
                  {validationErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Settings Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Delivery Settings
              </h3>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Delivery Time (minutes) *
                    </label>
                    <input
                      type="number"
                      name="deliveryTime.min"
                      value={formData.deliveryTime.min}
                      onChange={handleInputChange}
                      required
                      min="10"
                      max="120"
                      step="1"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.deliveryMin ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {validationErrors.deliveryMin && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.deliveryMin}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Delivery Time (minutes) *
                    </label>
                    <input
                      type="number"
                      name="deliveryTime.max"
                      value={formData.deliveryTime.max}
                      onChange={handleInputChange}
                      required
                      min="15"
                      max="180"
                      step="1"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.deliveryMax ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {validationErrors.deliveryMax && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.deliveryMax}</p>
                    )}
                  </div>
                </div>
                {validationErrors.deliveryTime && (
                  <p className="text-sm text-red-600">{validationErrors.deliveryTime}</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Charge (₹) *
                    </label>
                    <input
                      type="number"
                      name="deliveryCharge"
                      value={formData.deliveryCharge}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.deliveryCharge ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {validationErrors.deliveryCharge && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.deliveryCharge}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Order Amount (₹) *
                    </label>
                    <input
                      type="number"
                      name="minOrderAmount"
                      value={formData.minOrderAmount}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 ${
                        validationErrors.minOrderAmount ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {validationErrors.minOrderAmount && (
                      <p className="mt-1 text-sm text-red-600">{validationErrors.minOrderAmount}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Restaurant Features Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Restaurant Features
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="features.pureVeg"
                    checked={formData.features.pureVeg}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Pure Vegetarian
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="features.offersDelivery"
                    checked={formData.features.offersDelivery}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Offers Delivery
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="features.offersTakeaway"
                    checked={formData.features.offersTakeaway}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Offers Takeaway
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="features.hasParking"
                    checked={formData.features.hasParking}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Has Parking
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="features.hasWifi"
                    checked={formData.features.hasWifi}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Has WiFi
                  </label>
                </div>
              </div>
            </div>

            {/* Restaurant Status Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Restaurant Status
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isOpen"
                    checked={formData.isOpen}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Restaurant is Open
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Restaurant is Active
                  </label>
                </div>
              </div>
            </div>

            {/* Images Section */}
            <div className="pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Restaurant Images
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Images
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Select multiple high-quality images of your restaurant (interior, exterior, ambiance). 
                  Maximum 5 images, each up to 5MB.
                </p>
                {images.length > 0 && (
                  <p className="mt-2 text-sm text-green-600">
                    {images.length} image(s) selected
                  </p>
                )}
                {validationErrors.images && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.images}</p>
                )}
                
                {/* Image previews */}
                {renderImagePreviews()}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full md:w-auto px-8 py-3 bg-orange-600 text-white font-medium rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 transform hover:scale-105"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Restaurant...
                  </div>
                ) : (
                  'Create Restaurant & Add Food Items'
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            After creating your restaurant, you'll be redirected to add your food menu items.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddRestaurant;