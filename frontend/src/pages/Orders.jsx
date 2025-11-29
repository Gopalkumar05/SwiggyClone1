import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OrderHistory from '../components/order/OrderHistory';
import OrderTracking from '../components/order/OrderTracking';
import Loader from '../components/common/Loader';

const Orders = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('history');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Check for success message from checkout
    if (location.state?.message) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      // Clear location state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const recentOrders = [
    {
      _id: '1',
      orderId: 'ORD123456',
      restaurant: {
        _id: '1',
        name: 'Burger King',
        images: ['/burger-king.jpg']
      },
      items: [
        { food: { name: 'Whopper', price: 199 }, quantity: 2 },
        { food: { name: 'King Fries', price: 99 }, quantity: 1 }
      ],
      totalAmount: 497,
      finalAmount: 527,
      orderStatus: 'on_the_way',
      paymentStatus: 'completed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
      deliveryAddress: {
        address: '123 Main Street, Mumbai'
      },
      deliveryPerson: {
        name: 'Rahul Kumar',
        phone: '+91 9876543210'
      }
    }
  ];

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setActiveTab('tracking');
  };

  const handleBackToHistory = () => {
    setSelectedOrder(null);
    setActiveTab('history');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <span className="text-green-500 text-lg mr-3">✅</span>
              <div>
                <p className="text-green-800 font-medium">
                  Order placed successfully!
                </p>
                <p className="text-green-700 text-sm">
                  Your order #{location.state?.orderId} is being processed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {selectedOrder ? `Order #${selectedOrder.orderId}` : 'My Orders'}
              </h1>
              <p className="text-gray-600 mt-2">
                {selectedOrder 
                  ? 'Track your order in real-time' 
                  : 'View your order history and track current orders'
                }
              </p>
            </div>
            
            {selectedOrder && (
              <button
                onClick={handleBackToHistory}
                className="mt-4 sm:mt-0 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                ← Back to Orders
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        {!selectedOrder && (
          <div className="mb-6 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'history', name: 'Order History', count: 12 },
                { id: 'active', name: 'Active Orders', count: recentOrders.length }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                  {tab.count > 0 && (
                    <span className={`ml-2 py-0.5 px-2 text-xs rounded-full ${
                      activeTab === tab.id
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        )}

        {/* Content */}
        {selectedOrder ? (
          <OrderTracking order={selectedOrder} />
        ) : activeTab === 'active' ? (
          <div className="space-y-6">
            {recentOrders.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🚚</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Orders</h3>
                <p className="text-gray-600 mb-6">You don't have any orders in progress.</p>
                <button
                  onClick={() => navigate('/restaurants')}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
                >
                  Order Now
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {recentOrders.map(order => (
                  <div key={order._id} className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6">
                      {/* Order Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">Order #{order.orderId}</h3>
                          <p className="text-gray-600 text-sm mt-1">
                            Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                          </p>
                        </div>
                        <div className="mt-2 sm:mt-0">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                            {order.orderStatus.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Restaurant Info */}
                      <div className="flex items-center space-x-3 mb-4">
                        <img
                          src={order.restaurant.images[0]}
                          alt={order.restaurant.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">{order.restaurant.name}</h4>
                          <p className="text-gray-600 text-sm">{order.deliveryAddress.address}</p>
                        </div>
                      </div>

                      {/* Order Items Preview */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">
                            {order.items.length} item{order.items.length > 1 ? 's' : ''}
                          </span>
                          <span className="font-medium text-gray-900">
                            ₹{order.finalAmount.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {order.items.slice(0, 2).map(item => item.food.name).join(', ')}
                          {order.items.length > 2 && ` and ${order.items.length - 2} more`}
                        </p>
                      </div>

                      {/* Estimated Delivery */}
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                        <span>Estimated delivery</span>
                        <span className="font-medium">
                          {new Date(order.estimatedDelivery).toLocaleTimeString()}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                        >
                          Track Order
                        </button>
                        <button
                          onClick={() => navigate(`/restaurant/${order.restaurant._id}`)}
                          className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        >
                          Reorder
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <OrderHistory />
        )}

        {/* Help Section */}
        {!selectedOrder && (
          <div className="mt-12 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help with Your Order?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-orange-600 text-xl">📞</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">Call Support</h4>
                <p className="text-gray-600 text-sm">24/7 customer support</p>
                <a href="tel:+18001234567" className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  1800-123-4567
                </a>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-orange-600 text-xl">💬</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">Live Chat</h4>
                <p className="text-gray-600 text-sm">Instant help</p>
                <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  Start Chat
                </button>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-orange-600 text-xl">📧</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">Email Support</h4>
                <p className="text-gray-600 text-sm">Within 24 hours</p>
                <a href="mailto:support@swiggyclone.com" className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  Email Us
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;