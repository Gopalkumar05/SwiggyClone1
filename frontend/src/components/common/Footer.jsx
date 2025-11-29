import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const companyLinks = [
    { name: 'About us', path: '/about' },
    { name: 'Team', path: '/team' },
    { name: 'Careers', path: '/careers' },
    { name: 'Blog', path: '/blog' }
  ];

  const contactLinks = [
    { name: 'Help & Support', path: '/help' },
    { name: 'Partner with us', path: '/partner' },
    { name: 'Ride with us', path: '/ride' }
  ];

  const legalLinks = [
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Cookie Policy', path: '/cookies' }
  ];

  const socialLinks = [
    { icon: '📘', label: 'Facebook', url: '#' },
    { icon: '🐦', label: 'Twitter', url: '#' },
    { icon: '📷', label: 'Instagram', url: '#' },
    { icon: '💼', label: 'LinkedIn', url: '#' }
  ];

  const paymentMethods = [
    { icon: '💳', label: 'Credit Card' },
    { icon: '📱', label: 'UPI' },
    { icon: '💰', label: 'Wallet' },
    { icon: '🏦', label: 'Net Banking' }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email);
      setEmail('');
      // Add toast notification here
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">SwiggyClone</span>
            </Link>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Delivering happiness to your doorstep. Order food from your favorite restaurants and enjoy quick delivery.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-200"
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Company</h4>
              <ul className="space-y-2">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path} 
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Contact</h4>
              <ul className="space-y-2">
                {contactLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path} 
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Legal</h4>
              <ul className="space-y-2">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path} 
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download App & Newsletter */}
            <div className="space-y-6">
              {/* Download App */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-orange-400">Download App</h4>
                <div className="space-y-3">
                  <a 
                    href="#" 
                    className="flex items-center justify-center px-4 py-3 bg-black rounded-lg hover:bg-gray-800 transition-colors duration-200 border border-gray-700"
                  >
                    <span className="mr-2">📱</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-400">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center justify-center px-4 py-3 bg-black rounded-lg hover:bg-gray-800 transition-colors duration-200 border border-gray-700"
                  >
                    <span className="mr-2">▶️</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-400">Get it on</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Newsletter */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-orange-400">Newsletter</h4>
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-white placeholder-gray-400"
                    required
                  />
                  <button 
                    type="submit"
                    className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-medium"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              <p>&copy; {currentYear} SwiggyClone. All rights reserved.</p>
            </div>
            
            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm hidden sm:block">We accept:</span>
              <div className="flex space-x-2">
                {paymentMethods.map((method, index) => (
                  <div 
                    key={index}
                    className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 transition-colors duration-200"
                    title={method.label}
                  >
                    <span className="text-sm">{method.icon}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-gray-400 text-sm text-center lg:text-right">
              <p>🚚 Fast delivery across 1000+ cities</p>
            </div>
          </div>

          {/* Mobile Payment Info */}
          <div className="mt-4 pt-4 border-t border-gray-700 lg:hidden">
            <div className="text-center">
              <span className="text-gray-400 text-sm mb-2 block">We accept:</span>
              <div className="flex justify-center space-x-3">
                {paymentMethods.map((method, index) => (
                  <div 
                    key={index}
                    className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center"
                    title={method.label}
                  >
                    <span className="text-sm">{method.icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Safety Badges */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span className="text-green-400">🛡️</span>
              <span>100% Safe & Secure</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span className="text-blue-400">🚚</span>
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span className="text-yellow-400">⭐</span>
              <span>4.8+ Rating</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span className="text-red-400">❤️</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;