import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { useCart } from '../Context/CartContext';
import OrderSummary from '../components/order/OrderSummary';
import Loader from '../components/common/Loader';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState('address');
  const [formData, setFormData] = useState({
    address: user?.addresses?.find(addr => addr.isDefault) || {},
    paymentMethod: 'upi',
    instructions: ''
  });

  const deliveryCharge = 30;
  const tax = getCartTotal() * 0.05;
  const finalAmount = getCartTotal() + deliveryCharge + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddressSelect = (address) => {
    setFormData(prev => ({
      ...prev,
      address
    }));
  };

  const handlePlaceOrder = async () => {
    if (!formData.address._id) {
      alert('Please select a delivery address');
      return;
    }

    setLoading(true);
    try {
      // Simulate order placement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create order object
      const order = {
        orderId: 'ORD' + Date.now(),
        items: cartItems,
        totalAmount: getCartTotal(),
        deliveryCharge,
        taxAmount: tax,
        finalAmount,
        deliveryAddress: formData.address,
        paymentMethod: formData.paymentMethod,
        instructions: formData.instructions,
        restaurant: cartItems[0]?.restaurant // Assuming all items from same restaurant
      };

      // Clear cart and redirect to order success
      clearCart();
      navigate('/orders', { 
        state: { 
          message: 'Order placed successfully!',
          orderId: order.orderId
        }
      });
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-2">Complete your order in few simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {['address', 'payment', 'review'].map((step, index) => (
              <React.Fragment key={step}>
                <div className={`flex flex-col items-center ${activeStep === step ? 'text-orange-600' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    activeStep === step 
                      ? 'bg-orange-600 border-orange-600 text-white' 
                      : 'border-gray-300'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-sm mt-2 capitalize">{step}</span>
                </div>
                {index < 2 && (
                  <div className={`w-20 h-1 mx-4 ${
                    activeStep === 'payment' && index === 0 || activeStep === 'review' 
                      ? 'bg-orange-600' 
                      : 'bg-gray-300'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h2>
              
              {/* Address Selection */}
              <div className="space-y-4">
                {user.addresses?.map(address => (
                  <div
                    key={address._id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.address._id === address._id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                    onClick={() => handleAddressSelect(address)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            address.type === 'home' ? 'bg-blue-100 text-blue-800' :
                            address.type === 'work' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {address.type}
                          </span>
                          {address.isDefault && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-gray-900 font-medium">{address.address}</p>
                        {address.landmark && (
                          <p className="text-gray-600 text-sm mt-1">
                            <strong>Landmark:</strong> {address.landmark}
                          </p>
                        )}
                        <p className="text-gray-600 text-sm mt-1">
                          {address.city}, {address.state} - {address.pincode}
                        </p>
                      </div>
                      {formData.address._id === address._id && (
                        <div className="text-orange-500">✓</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Address */}
              <button
                onClick={() => navigate('/profile/address')}
                className="w-full mt-4 p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-orange-500 hover:text-orange-600 transition-colors"
              >
                + Add New Address
              </button>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: 'upi', name: 'UPI', description: 'Pay using UPI apps', icon: '📱' },
                  { id: 'card', name: 'Credit/Debit Card', description: 'Pay with your card', icon: '💳' },
                  { id: 'netbanking', name: 'Net Banking', description: 'Internet banking', icon: '🏦' },
                  { id: 'wallet', name: 'Wallet', description: 'Paytm, PhonePe, etc.', icon: '💰' },
                  { id: 'cod', name: 'Cash on Delivery', description: 'Pay when you receive', icon: '💵' }
                ].map(method => (
                  <label
                    key={method.id}
                    className={`flex items-center space-x-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={formData.paymentMethod === method.id}
                      onChange={handleInputChange}
                      className="text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{method.name}</div>
                      <div className="text-sm text-gray-600">{method.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Delivery Instructions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Instructions</h2>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
                rows="3"
                placeholder="Any specific delivery instructions? (Optional)"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm sticky top-8">
              <OrderSummary
                order={{
                  items: cartItems,
                  totalAmount: getCartTotal(),
                  deliveryCharge,
                  taxAmount: tax,
                  discountAmount: 0,
                  finalAmount
                }}
              />
              
              {/* Place Order Button */}
              <div className="p-6 border-t border-gray-200">
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading || !formData.address._id}
                  className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Loader type="spinner" size="small" color="white" />
                      <span>Placing Order...</span>
                    </div>
                  ) : (
                    `Place Order • ₹${finalAmount.toFixed(2)}`
                  )}
                </button>
                
                {/* Security Notice */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500 flex items-center justify-center">
                    <span className="mr-1">🔒</span>
                    Your payment information is secure and encrypted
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

export default Checkout;