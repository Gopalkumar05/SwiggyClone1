import React from 'react';

const OrderSummary = ({ order }) => {
  if (!order) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
      </div>
      
      <div className="p-6">
        {/* Order Items */}
        <div className="space-y-4 mb-6">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-start space-x-3">
                  <span className="text-sm text-gray-500 mt-1">{item.quantity} ×</span>
                  <div>
                    <p className="font-medium text-gray-900">{item.food.name}</p>
                    {item.addons && item.addons.length > 0 && (
                      <p className="text-sm text-gray-500 mt-1">
                        Addons: {item.addons.map(addon => addon.name).join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <p className="font-medium text-gray-900">
                ₹{((item.food.discountPrice || item.food.price) * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Price Breakdown */}
        <div className="space-y-2 border-t border-gray-200 pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Item Total</span>
            <span>₹{order.totalAmount.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Delivery Charge</span>
            <span>₹{order.deliveryCharge.toFixed(2)}</span>
          </div>
          
          {order.taxAmount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span>₹{order.taxAmount.toFixed(2)}</span>
            </div>
          )}
          
          {order.discountAmount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount</span>
              <span>-₹{order.discountAmount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-3">
            <span>Grand Total</span>
            <span>₹{order.finalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;