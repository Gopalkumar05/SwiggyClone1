import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader, { RestaurantSkeleton } from '../common/Loader';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockOrders = [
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
              orderStatus: 'delivered',
              paymentStatus: 'completed',
              createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
              deliveryAddress: {
                address: '123 Main Street, Mumbai'
              }
            },
            {
              _id: '2',
              orderId: 'ORD123457',
              restaurant: {
                _id: '2',
                name: 'Domino\'s Pizza',
                images: ['/dominos.jpg']
              },
              items: [
                { food: { name: 'Margherita Pizza', price: 299 }, quantity: 1 }
              ],
              totalAmount: 299,
              finalAmount: 329,
              orderStatus: 'on_the_way',
              paymentStatus: 'completed',
              createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
              deliveryAddress: {
                address: '123 Main Street, Mumbai'
              }
            }
          ];
          setOrders(mockOrders);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.orderStatus === filter;
  });

  const getStatusColor = (status) => {
    const colors = {
      placed: 'bg-blue-100 text-blue-800',
      confirmed: 'bg-yellow-100 text-yellow-800',
      preparing: 'bg-orange-100 text-orange-800',
      ready: 'bg-purple-100 text-purple-800',
      picked_up: 'bg-indigo-100 text-indigo-800',
      on_the_way: 'bg-green-100 text-green-800',
      delivered: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RestaurantSkeleton count={4} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
          <p className="text-gray-600 mt-2">View your past and current orders</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'on_the_way', 'delivered', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
                  filter === status
                    ? 'bg-orange-100 text-orange-700 border border-orange-500'
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-orange-500'
                }`}
              >
                {status === 'all' ? 'All Orders' : status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "You haven't placed any orders yet."
                : `No ${filter.replace('_', ' ')} orders found.`
              }
            </p>
            <Link
              to="/restaurants"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
            >
              Order Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <div key={order._id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-6">
                  {/* Order Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">Order #{order.orderId}</h3>
                      <p className="text-gray-600 text-sm mt-1">
                        {new Date(order.createdAt).toLocaleDateString()} • {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex items-center space-x-3">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus.replace('_', ' ')}
                      </span>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        order.paymentStatus === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Restaurant Info */}
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={order.restaurant.images[0] || '/default-restaurant.jpg'}
                      alt={order.restaurant.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">{order.restaurant.name}</h4>
                      <p className="text-gray-600 text-sm">{order.deliveryAddress.address}</p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mb-4">
                    {order.items.slice(0, 2).map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          {item.quantity} × {item.food.name}
                        </span>
                        <span className="text-gray-900">₹{(item.food.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <p className="text-gray-500 text-sm mt-1">
                        +{order.items.length - 2} more items
                      </p>
                    )}
                  </div>

                  {/* Order Footer */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-gray-200">
                    <div className="text-lg font-semibold text-gray-900">
                      ₹{order.finalAmount.toFixed(2)}
                    </div>
                    <div className="mt-2 sm:mt-0 flex space-x-3">
                      <Link
                        to={`/orders/${order._id}`}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        View Details
                      </Link>
                      {order.orderStatus === 'delivered' && (
                        <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-md text-sm font-medium hover:bg-orange-50">
                          Reorder
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;