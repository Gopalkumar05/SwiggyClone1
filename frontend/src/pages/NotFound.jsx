import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* Animated 404 */}
        <div className="mb-8">
          <div className="relative">
            <div className="text-9xl font-bold text-gray-300">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl font-bold text-orange-500 animate-bounce">😕</div>
            </div>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8 text-lg">
          Oops! The page you're looking for seems to have gone on a food break. 
          Let's get you back to something delicious!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 transition-colors"
          >
            🏠 Go Home
          </Link>
          <Link
            to="/restaurants"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            🍕 Browse Restaurants
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h3 className="text-sm font-medium text-gray-500 mb-4">QUICK LINKS</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link
              to="/orders"
              className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-gray-700"
            >
              <div className="text-2xl mb-2">📦</div>
              <div className="font-medium">My Orders</div>
            </Link>
            <Link
              to="/profile"
              className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-gray-700"
            >
              <div className="text-2xl mb-2">👤</div>
              <div className="font-medium">Profile</div>
            </Link>
            <Link
              to="/help"
              className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-gray-700"
            >
              <div className="text-2xl mb-2">❓</div>
              <div className="font-medium">Help</div>
            </Link>
            <Link
              to="/offers"
              className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-gray-700"
            >
              <div className="text-2xl mb-2">🎁</div>
              <div className="font-medium">Offers</div>
            </Link>
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-12 p-4 bg-orange-50 rounded-lg">
          <h4 className="font-medium text-orange-800 mb-2">Need Help?</h4>
          <p className="text-orange-700 text-sm mb-3">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex justify-center space-x-6">
            <a
              href="tel:+18001234567"
              className="text-orange-600 hover:text-orange-700 text-sm font-medium"
            >
              📞 Call Support
            </a>
            <a
              href="mailto:support@swiggyclone.com"
              className="text-orange-600 hover:text-orange-700 text-sm font-medium"
            >
              📧 Email Us
            </a>
          </div>
        </div>

        {/* Fun Animation */}
        <div className="mt-8 flex justify-center space-x-2">
          {['🍕', '🍔', '🍟', '🌮', '🍣', '🍦'].map((emoji, index) => (
            <span
              key={index}
              className="text-2xl animate-bounce"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFound;