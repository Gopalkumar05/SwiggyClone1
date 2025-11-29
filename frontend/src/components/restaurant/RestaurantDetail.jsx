


import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRestaurant } from '../../Context/RestaurantContext';
import { useCart } from '../../Context/CartContext';
import { useAuth } from '../../Context/AuthContext';
import FoodItem from './FoodItem';
import Loader from '../common/Loader';
// import ReviewSection from './ReviewSection';
// import ImageGallery from './ImageGallery';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    getRestaurantById, 
    getRestaurantMenu, 
    currentRestaurant, 
    loading, 
    error,
    toggleFavorite,
    getRestaurantReviews
  } = useRestaurant();
  const { addToCart, cartItems } = useCart();
  
  const [foods, setFoods] = useState({});
  const [activeCategory, setActiveCategory] = useState('');
  const [menuLoading, setMenuLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('menu');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState('all');
  
  const menuRef = useRef(null);
  const reviewsRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        setMenuLoading(true);
        
        // Fetch restaurant details
        const restaurant = await getRestaurantById(id);
        
        // Check if restaurant is favorite
        if (user && restaurant?.data?.restaurant) {
          setIsFavorite(restaurant.data.restaurant.isFavorite || false);
        }
        
        // Fetch restaurant menu
        const menuResponse = await getRestaurantMenu(id);
        
        if (menuResponse && menuResponse.menu) {
          setFoods(menuResponse.menu);
          // Set first category as active
          const categories = Object.keys(menuResponse.menu);
          if (categories.length > 0) {
            setActiveCategory(categories[0]);
          }
        }
      } catch (error) {
        console.error('Error fetching restaurant data:', error);
      } finally {
        setMenuLoading(false);
      }
    };

    if (id) {
      fetchRestaurantData();
    }
  }, [id, getRestaurantById, getRestaurantMenu, user]);

  const fetchReviews = async () => {
    try {
      setReviewsLoading(true);
      const reviewsResponse = await getRestaurantReviews(id);
      if (reviewsResponse && reviewsResponse.data) {
        setReviews(reviewsResponse.data.reviews || []);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleAddToCart = (foodItem) => {
    addToCart(foodItem, currentRestaurant);
    
    // Show success feedback
    const event = new CustomEvent('showToast', {
      detail: {
        message: `${foodItem.name} added to cart!`,
        type: 'success'
      }
    });
    window.dispatchEvent(event);
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      await toggleFavorite(id);
      setIsFavorite(!isFavorite);
      
      const event = new CustomEvent('showToast', {
        detail: {
          message: !isFavorite ? 'Added to favorites!' : 'Removed from favorites!',
          type: 'success'
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const scrollToSection = (section) => {
    const sections = {
      menu: menuRef,
      reviews: reviewsRef,
      info: infoRef
    };
    
    if (sections[section]?.current) {
      sections[section].current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Filter foods based on search and veg filter
  const getFilteredFoods = () => {
    if (!foods[activeCategory]) return [];
    
    return foods[activeCategory].filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           food.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesVegFilter = vegFilter === 'all' || 
                              (vegFilter === 'veg' && food.isVeg) ||
                              (vegFilter === 'nonveg' && !food.isVeg);
      
      return matchesSearch && matchesVegFilter;
    });
  };

  // Calculate restaurant stats
  const calculateStats = () => {
    const allFoods = Object.values(foods).flat();
    const totalItems = allFoods.length;
    const vegItems = allFoods.filter(food => food.isVeg).length;
    const nonVegItems = totalItems - vegItems;
    const averageRating = currentRestaurant?.rating || 0;
    const totalRatings = currentRestaurant?.totalRatings || 0;

    return { totalItems, vegItems, nonVegItems, averageRating, totalRatings };
  };

  const stats = calculateStats();
  const filteredFoods = getFilteredFoods();
  const categories = Object.keys(foods);
  const isRestaurantOpen = currentRestaurant?.isOpen && currentRestaurant?.isActive;

  // Auto-scroll to active category
  useEffect(() => {
    if (activeCategory && menuRef.current) {
      const categoryElement = document.getElementById(`category-${activeCategory}`);
      if (categoryElement) {
        categoryElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [activeCategory]);

  if (loading || menuLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader type="spinner" size="large" text="Loading restaurant..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error loading restaurant</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-4">
            <button 
              onClick={() => window.location.reload()}
              className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition-colors"
            >
              Try Again
            </button>
            <button 
              onClick={() => navigate('/restaurants')}
              className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition-colors"
            >
              Browse Restaurants
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentRestaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant not found</h2>
          <p className="text-gray-600">The restaurant you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/restaurants')}
            className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition-colors"
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Restaurant Image Gallery */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <ImageGallery 
                images={currentRestaurant.images} 
                restaurantName={currentRestaurant.name}
              />
            </div>

            {/* Restaurant Info */}
            <div className="flex-1">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{currentRestaurant.name}</h1>
                    <button
                      onClick={handleFavoriteToggle}
                      className="flex-shrink-0 ml-4 p-2 text-gray-400 hover:text-red-500 transition-colors"
                      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <svg 
                        className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : ''}`}
                        fill={isFavorite ? 'currentColor' : 'none'}
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-lg">{currentRestaurant.description}</p>
                  
                  {/* Rating and Stats */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    {currentRestaurant.rating > 0 && (
                      <>
                        <div className="flex items-center space-x-1 bg-green-50 px-3 py-1 rounded-full">
                          <span className="flex items-center text-green-700">
                            <span className="text-yellow-500 mr-1">⭐</span>
                            <span className="font-semibold">{currentRestaurant.rating}</span>
                          </span>
                          <span className="text-green-600">({currentRestaurant.totalRatings || 0}+ ratings)</span>
                        </div>
                        <span className="text-gray-300">•</span>
                      </>
                    )}
                    
                    {currentRestaurant.deliveryTime && (
                      <>
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                          🕒 {currentRestaurant.deliveryTime.min}-{currentRestaurant.deliveryTime.max} mins
                        </span>
                        <span className="text-gray-300">•</span>
                      </>
                    )}
                    
                    <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
                      🚚 ₹{currentRestaurant.deliveryCharge || 0} delivery
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full">
                      💰 ₹{currentRestaurant.minOrderAmount || 0} min order
                    </span>
                  </div>

                  {/* Additional Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span className={`flex items-center ${isRestaurantOpen ? 'text-green-600' : 'text-red-600'}`}>
                      <span className={`w-2 h-2 rounded-full mr-2 ${isRestaurantOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      {isRestaurantOpen ? 'Open now' : 'Closed'}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span>{Array.isArray(currentRestaurant.cuisine) ? currentRestaurant.cuisine.join(', ') : currentRestaurant.cuisine}</span>
                    {currentRestaurant.address && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span>📍 {currentRestaurant.address.street}, {currentRestaurant.address.city}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8">
                  {['menu', 'reviews', 'info'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab);
                        scrollToSection(tab);
                      }}
                      className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                        activeTab === tab
                          ? 'border-orange-500 text-orange-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab} 
                      {tab === 'reviews' && ` (${reviews.length})`}
                      {tab === 'menu' && ` (${stats.totalItems})`}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Menu Section */}
        <section ref={menuRef} id="menu-section" className="scroll-mt-24">
          {activeTab === 'menu' && (
            <div>
              {!isRestaurantOpen ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                  <div className="text-6xl mb-4">🚫</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant is closed</h2>
                  <p className="text-gray-600">This restaurant is currently not accepting orders.</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Opening hours: {currentRestaurant.openingHours?.open} - {currentRestaurant.openingHours?.close}
                  </p>
                </div>
              ) : categories.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                  <div className="text-6xl mb-4">🍽️</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">No menu available</h2>
                  <p className="text-gray-600">This restaurant hasn't added any items to their menu yet.</p>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Categories Sidebar */}
                  <div className="lg:w-80 flex-shrink-0">
                    <div className="bg-white rounded-lg shadow-sm sticky top-4">
                      {/* Search and Filters */}
                      <div className="p-4 border-b border-gray-200">
                        <div className="space-y-4">
                          {/* Search */}
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Search menu..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                              </svg>
                            </div>
                          </div>
                          
                          {/* Veg Filter */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Filter</label>
                            <div className="flex space-x-2">
                              {['all', 'veg', 'nonveg'].map((filter) => (
                                <button
                                  key={filter}
                                  onClick={() => setVegFilter(filter)}
                                  className={`px-3 py-1 text-sm rounded-full border transition-colors capitalize ${
                                    vegFilter === filter
                                      ? 'bg-orange-100 border-orange-500 text-orange-700'
                                      : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                                  }`}
                                >
                                  {filter === 'veg' ? '🥬 Veg' : filter === 'nonveg' ? '🍗 Non-Veg' : 'All'}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Categories */}
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                        <nav className="space-y-1 max-h-96 overflow-y-auto">
                          {categories.map(category => (
                            <button
                              key={category}
                              id={`category-${category}`}
                              onClick={() => setActiveCategory(category)}
                              className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-all ${
                                activeCategory === category
                                  ? 'bg-orange-50 text-orange-700 border-l-4 border-orange-500'
                                  : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span>{category}</span>
                                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                                  {foods[category].length}
                                </span>
                              </div>
                            </button>
                          ))}
                        </nav>
                      </div>
                    </div>
                  </div>

                  {/* Food Items */}
                  <div className="flex-1">
                    {activeCategory && (
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <h2 className="text-2xl font-bold text-gray-900">{activeCategory}</h2>
                          <span className="text-gray-500 text-sm">
                            {filteredFoods.length} of {foods[activeCategory].length} items
                          </span>
                        </div>
                        
                        {filteredFoods.length === 0 ? (
                          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                            <div className="text-4xl mb-4">🔍</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
                            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
                          </div>
                        ) : (
                          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            {filteredFoods.map(food => (
                              <FoodItem 
                                key={food._id} 
                                food={food} 
                                restaurant={currentRestaurant}
                                onAddToCart={handleAddToCart}
                                isInCart={cartItems.some(item => item._id === food._id)}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Reviews Section */}
        <section ref={reviewsRef} id="reviews-section" className="scroll-mt-24 mt-12">
          {activeTab === 'reviews' && (
            <ReviewSection 
              restaurantId={id}
              reviews={reviews}
              loading={reviewsLoading}
              onReviewsLoad={fetchReviews}
              restaurantRating={currentRestaurant.rating}
              totalRatings={currentRestaurant.totalRatings}
            />
          )}
        </section>

        {/* Info Section */}
        <section ref={infoRef} id="info-section" className="scroll-mt-24 mt-12">
          {activeTab === 'info' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Restaurant Information</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gray-600">{currentRestaurant.contact?.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-600">{currentRestaurant.contact?.email}</span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Address</h3>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-gray-400 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div className="text-gray-600">
                      <p>{currentRestaurant.address?.street}</p>
                      <p>{currentRestaurant.address?.city}, {currentRestaurant.address?.state}</p>
                      <p>PIN: {currentRestaurant.address?.pincode}</p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Opening Hours</h3>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">
                      {currentRestaurant.openingHours?.open} - {currentRestaurant.openingHours?.close}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
                  <div className="space-y-2">
                    {currentRestaurant.features?.pureVeg && (
                      <div className="flex items-center text-green-600">
                        <span className="mr-2">🥬</span>
                        <span>Pure Vegetarian</span>
                      </div>
                    )}
                    {currentRestaurant.features?.offersDelivery && (
                      <div className="flex items-center text-blue-600">
                        <span className="mr-2">🚚</span>
                        <span>Delivery Available</span>
                      </div>
                    )}
                    {currentRestaurant.features?.offersTakeaway && (
                      <div className="flex items-center text-orange-600">
                        <span className="mr-2">🥡</span>
                        <span>Takeaway Available</span>
                      </div>
                    )}
                    {currentRestaurant.features?.hasParking && (
                      <div className="flex items-center text-purple-600">
                        <span className="mr-2">🅿️</span>
                        <span>Parking Available</span>
                      </div>
                    )}
                    {currentRestaurant.features?.hasWifi && (
                      <div className="flex items-center text-indigo-600">
                        <span className="mr-2">📶</span>
                        <span>Free WiFi</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default RestaurantDetail;