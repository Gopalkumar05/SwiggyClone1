import React, { useState, useEffect } from 'react';
import Loader from '../common/Loader';

const OrderTracking = ({ order }) => {
  const [currentStatus, setCurrentStatus] = useState('');
  const [progress, setProgress] = useState(0);

  const orderSteps = [
    { status: 'placed', label: 'Order Placed', description: 'Your order has been received' },
    { status: 'confirmed', label: 'Order Confirmed', description: 'Restaurant has confirmed your order' },
    { status: 'preparing', label: 'Preparing Food', description: 'Chef is cooking your delicious meal' },
    { status: 'ready', label: 'Ready for Pickup', description: 'Your order is ready for delivery' },
    { status: 'picked_up', label: 'Picked Up', description: 'Delivery partner has picked up your order' },
    { status: 'on_the_way', label: 'On the Way', description: 'Your food is on its way to you' },
    { status: 'delivered', label: 'Delivered', description: 'Order delivered successfully' }
  ];

  useEffect(() => {
    if (order) {
      setCurrentStatus(order.orderStatus);
      const currentIndex = orderSteps.findIndex(step => step.status === order.orderStatus);
      const progressPercentage = ((currentIndex + 1) / orderSteps.length) * 100;
      setProgress(progressPercentage);
    }
  }, [order]);

  if (!order) {
    return (
      <div className="text-center py-8">
        <Loader type="spinner" text="Loading order details..." />
      </div>
    );
  }

  const currentStepIndex = orderSteps.findIndex(step => step.status === currentStatus);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Order #{order.orderId}</h3>
            <p className="text-gray-600 text-sm mt-1">
              Estimated delivery: {new Date(order.estimatedDelivery).toLocaleTimeString()}
            </p>
          </div>
          <div className="mt-2 sm:mt-0">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              currentStatus === 'delivered' 
                ? 'bg-green-100 text-green-800'
                : 'bg-orange-100 text-orange-800'
            }`}>
              {orderSteps.find(step => step.status === currentStatus)?.label}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Order Placed</span>
            <span>Delivered</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-orange-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Order Steps */}
        <div className="space-y-6">
          {orderSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            
            return (
              <div key={step.status} className="flex items-start space-x-4">
                {/* Step Indicator */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  isCompleted
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : isCurrent
                    ? 'border-orange-500 text-orange-500'
                    : 'border-gray-300 text-gray-300'
                }`}>
                  {isCompleted ? (
                    <span>✓</span>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <h4 className={`font-medium ${
                    isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </h4>
                  <p className={`text-sm mt-1 ${
                    isCompleted || isCurrent ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {step.description}
                  </p>
                  
                  {/* Current Step Additional Info */}
                  {isCurrent && (
                    <div className="mt-2 p-3 bg-orange-50 rounded-lg">
                      {currentStatus === 'on_the_way' && order.deliveryPerson && (
                        <p className="text-sm text-orange-700">
                          🚗 Your delivery partner {order.deliveryPerson.name} is on the way
                        </p>
                      )}
                      {currentStatus === 'preparing' && (
                        <p className="text-sm text-orange-700">
                          👨‍🍳 Your food is being prepared at {order.restaurant.name}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Step Time */}
                  {isCompleted && index < orderSteps.length - 1 && (
                    <p className="text-xs text-gray-500 mt-1">
                      Completed at {new Date().toLocaleTimeString()}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery Info */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Delivery Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Delivery Address</p>
              <p className="text-gray-900 font-medium">{order.deliveryAddress.address}</p>
            </div>
            <div>
              <p className="text-gray-600">Payment Method</p>
              <p className="text-gray-900 font-medium capitalize">{order.paymentMethod}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;