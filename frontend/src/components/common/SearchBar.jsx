import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SearchBar = ({ onSearch, placeholder = "Search for restaurants or food..." }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();

  const popularSearches = [
    'Pizza', 'Burger', 'Biryani', 'Chinese', 'North Indian',
    'South Indian', 'Ice Cream', 'Cakes', 'Momos', 'Sandwich'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSuggestionsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setSearchTerm('');
    setIsSuggestionsOpen(false);
  }, [location]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.length > 0) {
      const filtered = popularSearches.filter(item =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setIsSuggestionsOpen(true);
    } else {
      setSuggestions(popularSearches);
      setIsSuggestionsOpen(true);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setIsSuggestionsOpen(false);
    onSearch(suggestion);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      setIsSuggestionsOpen(false);
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    setIsSuggestionsOpen(false);
  };

  const handleFocus = () => {
    if (searchTerm.length === 0) {
      setSuggestions(popularSearches);
    }
    setIsSuggestionsOpen(true);
  };

  return (
    <div className="relative w-full" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={handleFocus}
            placeholder={placeholder}
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
          />
          
          {/* Clear button */}
          {searchTerm && (
            <button
              type="button"
              className="absolute right-12 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={handleClear}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* Search button */}
          <button 
            type="submit" 
            className="absolute right-0 top-0 h-full px-4 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {isSuggestionsOpen && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
            <div className="p-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-500">Popular Searches</span>
            </div>
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <svg className="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-gray-700">{suggestion}</span>
              </div>
            ))}
          </div>
        )}

        {/* No results message */}
        {isSuggestionsOpen && searchTerm.length > 0 && suggestions.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
            <div className="p-4 text-center text-gray-500">
              No results found for "{searchTerm}"
            </div>
          </div>
        )}
      </form>

      {/* Quick Filters */}
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <span className="text-sm text-gray-500 hidden sm:block">Quick filters:</span>
        {['Veg', 'Non-Veg', '₹300-₹600', '4.0+', 'Fast Delivery'].map((filter, index) => (
          <button
            key={index}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-orange-100 hover:text-orange-600 transition-colors"
            onClick={() => onSearch(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;