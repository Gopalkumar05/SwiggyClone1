// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../Context/AuthContext';
// import Loader from '../components/common/Loader';

// const Home = () => {
//   const { user } = useAuth();
//   const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
//   const [popularCuisines, setPopularCuisines] = useState([]);
//   const [offers, setOffers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchHomeData = async () => {
//       try {
//         // Simulate API calls
//         setTimeout(() => {
//           setFeaturedRestaurants([
//             {
//               _id: '1',
//               name: 'Burger King',
//               cuisine: ['Burgers', 'American'],
//               images: ['/burger-king.jpg'],
//               rating: 4.2,
//               deliveryTime: { min: 25, max: 40 },
//               deliveryCharge: 30,
//               isOpen: true
//             },
//             {
//               _id: '2',
//               name: 'Domino\'s Pizza',
//               cuisine: ['Pizza', 'Italian'],
//               images: ['/dominos.jpg'],
//               rating: 4.1,
//               deliveryTime: { min: 30, max: 45 },
//               deliveryCharge: 25,
//               isOpen: true
//             },
//             {
//               _id: '3',
//               name: 'Haldiram\'s',
//               cuisine: ['North Indian', 'Sweets'],
//               images: ['/haldirams.jpg'],
//               rating: 4.3,
//               deliveryTime: { min: 35, max: 50 },
//               deliveryCharge: 40,
//               isOpen: true
//             },
//             {
//               _id: '4',
//               name: 'KFC',
//               cuisine: ['Fast Food', 'Chicken'],
//               images: ['/kfc.jpg'],
//               rating: 4.0,
//               deliveryTime: { min: 20, max: 35 },
//               deliveryCharge: 35,
//               isOpen: true
//             }
//           ]);

//           setPopularCuisines([
//             { name: 'Burgers', image: '/cuisine-burgers.jpg', count: 125 },
//             { name: 'Pizza', image: '/cuisine-pizza.jpg', count: 98 },
//             { name: 'Chinese', image: '/cuisine-chinese.jpg', count: 156 },
//             { name: 'North Indian', image: '/cuisine-north-indian.jpg', count: 203 },
//             { name: 'South Indian', image: '/cuisine-south-indian.jpg', count: 87 },
//             { name: 'Biryani', image: '/cuisine-biryani.jpg', count: 112 },
//             { name: 'Desserts', image: '/cuisine-desserts.jpg', count: 76 },
//             { name: 'Street Food', image: '/cuisine-street-food.jpg', count: 134 }
//           ]);

//           setOffers([
//             {
//               id: 1,
//               title: '50% OFF',
//               description: 'Up to ₹100 | Use code SWIGGYIT',
//               color: 'bg-orange-500',
//               restaurants: 45
//             },
//             {
//               id: 2,
//               title: 'FREE DELIVERY',
//               description: 'On orders above ₹199',
//               color: 'bg-green-500',
//               restaurants: 32
//             },
//             {
//               id: 3,
//               title: 'FLAT ₹75 OFF',
//               description: 'On first order | Use code NEW75',
//               color: 'bg-purple-500',
//               restaurants: 28
//             },
//             {
//               id: 4,
//               title: 'BUY 1 GET 1',
//               description: 'On selected items',
//               color: 'bg-blue-500',
//               restaurants: 15
//             }
//           ]);

//           setLoading(false);
//         }, 1500);
//       } catch (error) {
//         console.error('Error fetching home data:', error);
//         setLoading(false);
//       }
//     };

//     fetchHomeData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <Loader type="spinner" size="large" text="Loading delicious food..." />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//           <div className="text-center">
//             <h1 className="text-4xl md:text-6xl font-bold mb-6">
//               {user ? `Welcome back, ${user.name}!` : 'Hungry?'}
//             </h1>
//             <p className="text-xl md:text-2xl mb-8 opacity-90">
//               Order food from favourite restaurants near you.
//             </p>
//             <div className="max-w-2xl mx-auto">
//               <div className="bg-white rounded-lg p-2 shadow-lg">
//                 <div className="flex">
//                   <input
//                     type="text"
//                     placeholder="Enter your delivery location"
//                     className="flex-1 px-4 py-3 text-gray-900 rounded-l-lg focus:outline-none"
//                   />
//                   <button className="bg-orange-500 text-white px-6 py-3 rounded-r-lg hover:bg-orange-600 transition-colors font-medium">
//                     Find Food
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Offers Section */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-gray-900 mb-8">Best Offers for You</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {offers.map(offer => (
//               <div
//                 key={offer.id}
//                 className={`${offer.color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer`}
//               >
//                 <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
//                 <p className="text-white text-opacity-90 mb-4">{offer.description}</p>
//                 <div className="flex items-center text-sm">
//                   <span>{offer.restaurants}+ restaurants</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Quick Filters */}
//       <section className="py-8 bg-white border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar">
//             {['Delivery', 'Dining', 'Nightlife', 'Nutrition', 'Takeaway'].map(filter => (
//               <button
//                 key={filter}
//                 className="flex flex-col items-center space-y-2 min-w-20 flex-shrink-0 group"
//               >
//                 <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-orange-100 transition-colors">
//                   <span className="text-2xl">
//                     {filter === 'Delivery' && '🚚'}
//                     {filter === 'Dining' && '🍽️'}
//                     {filter === 'Nightlife' && '🌙'}
//                     {filter === 'Nutrition' && '🥗'}
//                     {filter === 'Takeaway' && '📦'}
//                   </span>
//                 </div>
//                 <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600">
//                   {filter}
//                 </span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Popular Cuisines */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Cuisines</h2>
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
//             {popularCuisines.map(cuisine => (
//               <Link
//                 key={cuisine.name}
//                 to={`/restaurants?cuisine=${cuisine.name}`}
//                 className="group text-center"
//               >
//                 <div className="w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
//                   <img
//                     src={cuisine.image}
//                     alt={cuisine.name}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                   />
//                 </div>
//                 <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600">
//                   {cuisine.name}
//                 </span>
//                 <span className="text-xs text-gray-500 block mt-1">
//                   {cuisine.count} places
//                 </span>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Restaurants */}
//       <section className="py-12 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">Top Restaurants</h2>
//             <Link
//               to="/restaurants"
//               className="text-orange-600 hover:text-orange-700 font-medium"
//             >
//               View All →
//             </Link>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {featuredRestaurants.map(restaurant => (
//               <Link
//                 key={restaurant._id}
//                 to={`/restaurant/${restaurant._id}`}
//                 className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
//               >
//                 <div className="relative h-48 overflow-hidden">
//                   <img
//                     src={restaurant.images[0]}
//                     alt={restaurant.name}
//                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                   />
//                   <div className="absolute top-3 right-3 bg-white rounded-full p-1 shadow-md">
//                     <span className="text-red-500">❤️</span>
//                   </div>
//                 </div>
//                 <div className="p-4">
//                   <h3 className="font-semibold text-lg text-gray-900 mb-1 truncate">
//                     {restaurant.name}
//                   </h3>
//                   <p className="text-gray-600 text-sm mb-2 truncate">
//                     {restaurant.cuisine.join(', ')}
//                   </p>
//                   <div className="flex items-center justify-between text-sm text-gray-600">
//                     <div className="flex items-center space-x-1">
//                       <span className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded">
//                         <span className="text-xs">⭐</span>
//                         <span className="ml-1 font-medium">{restaurant.rating}</span>
//                       </span>
//                     </div>
//                     <span>•</span>
//                     <span>{restaurant.deliveryTime.min}-{restaurant.deliveryTime.max} mins</span>
//                     <span>•</span>
//                     <span>₹{restaurant.deliveryCharge}</span>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* App Download Section */}
//       <section className="py-16 bg-orange-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-4xl font-bold text-gray-900 mb-4">
//                 Get the Swiggy Clone App
//               </h2>
//               <p className="text-lg text-gray-600 mb-6">
//                 Order food from your favorite restaurants with just a few taps. 
//                 Fast delivery, exclusive offers, and much more!
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
//                   <span className="mr-3 text-2xl">📱</span>
//                   <div className="text-left">
//                     <div className="text-xs">Download on the</div>
//                     <div className="font-semibold">App Store</div>
//                   </div>
//                 </button>
//                 <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
//                   <span className="mr-3 text-2xl">▶️</span>
//                   <div className="text-left">
//                     <div className="text-xs">Get it on</div>
//                     <div className="font-semibold">Google Play</div>
//                   </div>
//                 </button>
//               </div>
//             </div>
//             <div className="flex justify-center">
//               <div className="relative">
//                 <img
//                   src="/app-screenshot.png"
//                   alt="Swiggy Clone App"
//                   className="w-80 rounded-2xl shadow-2xl"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-orange-600">🚀</span>
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning-Fast Delivery</h3>
//               <p className="text-gray-600">
//                 Get your food delivered in 30 minutes or receive it for free*
//               </p>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-orange-600">🍕</span>
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">Wide Variety</h3>
//               <p className="text-gray-600">
//                 Choose from 5000+ restaurants and 50+ cuisines
//               </p>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-orange-600">💳</span>
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Payments</h3>
//               <p className="text-gray-600">
//                 Pay with credit cards, UPI, or cash on delivery
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { useRestaurant } from '../Context/RestaurantContext';
import Loader from '../components/common/Loader';

const Home = () => {
  const { user } = useAuth();
  const { getFeaturedRestaurants, getPopularCuisines } = useRestaurant();
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [popularCuisines, setPopularCuisines] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch featured restaurants from API
        const restaurantsResponse = await getFeaturedRestaurants();
        if (restaurantsResponse && restaurantsResponse.data) {
          setFeaturedRestaurants(restaurantsResponse.data.restaurants || []);
        }

        // Fetch popular cuisines from API
        const cuisinesResponse = await getPopularCuisines();
        if (cuisinesResponse && cuisinesResponse.data) {
          setPopularCuisines(cuisinesResponse.data.cuisines || []);
        }

        // Static offers (you can make this dynamic too)
        setOffers([
          {
            id: 1,
            title: '50% OFF',
            description: 'Up to ₹100 | Use code SWIGGYIT',
            color: 'bg-orange-500',
            restaurants: 45
          },
          {
            id: 2,
            title: 'FREE DELIVERY',
            description: 'On orders above ₹199',
            color: 'bg-green-500',
            restaurants: 32
          },
          {
            id: 3,
            title: 'FLAT ₹75 OFF',
            description: 'On first order | Use code NEW75',
            color: 'bg-purple-500',
            restaurants: 28
          },
          {
            id: 4,
            title: 'BUY 1 GET 1',
            description: 'On selected items',
            color: 'bg-blue-500',
            restaurants: 15
          }
        ]);

      } catch (error) {
        console.error('Error fetching home data:', error);
        setError('Failed to load data. Please try again.');
        
        // Fallback to mock data if API fails
        setFeaturedRestaurants(getMockRestaurants());
        setPopularCuisines(getMockCuisines());
        setOffers(getMockOffers());
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, [getFeaturedRestaurants, getPopularCuisines]);

  // Mock data fallback
  const getMockRestaurants = () => [
    {
      _id: '1',
      name: 'Burger King',
      cuisine: ['Burgers', 'American'],
      images: ['/burger-king.jpg'],
      rating: 4.2,
      deliveryTime: { min: 25, max: 40 },
      deliveryCharge: 30,
      isOpen: true
    },
    {
      _id: '2',
      name: 'Domino\'s Pizza',
      cuisine: ['Pizza', 'Italian'],
      images: ['/dominos.jpg'],
      rating: 4.1,
      deliveryTime: { min: 30, max: 45 },
      deliveryCharge: 25,
      isOpen: true
    },
    {
      _id: '3',
      name: 'Haldiram\'s',
      cuisine: ['North Indian', 'Sweets'],
      images: ['/haldirams.jpg'],
      rating: 4.3,
      deliveryTime: { min: 35, max: 50 },
      deliveryCharge: 40,
      isOpen: true
    },
    {
      _id: '4',
      name: 'KFC',
      cuisine: ['Fast Food', 'Chicken'],
      images: ['/kfc.jpg'],
      rating: 4.0,
      deliveryTime: { min: 20, max: 35 },
      deliveryCharge: 35,
      isOpen: true
    }
  ];

  const getMockCuisines = () => [
    { name: 'Burgers', image: '/cuisine-burgers.jpg', count: 125 },
    { name: 'Pizza', image: '/cuisine-pizza.jpg', count: 98 },
    { name: 'Chinese', image: '/cuisine-chinese.jpg', count: 156 },
    { name: 'North Indian', image: '/cuisine-north-indian.jpg', count: 203 },
    { name: 'South Indian', image: '/cuisine-south-indian.jpg', count: 87 },
    { name: 'Biryani', image: '/cuisine-biryani.jpg', count: 112 },
    { name: 'Desserts', image: '/cuisine-desserts.jpg', count: 76 },
    { name: 'Street Food', image: '/cuisine-street-food.jpg', count: 134 }
  ];

  const getMockOffers = () => [
    {
      id: 1,
      title: '50% OFF',
      description: 'Up to ₹100 | Use code SWIGGYIT',
      color: 'bg-orange-500',
      restaurants: 45
    },
    {
      id: 2,
      title: 'FREE DELIVERY',
      description: 'On orders above ₹199',
      color: 'bg-green-500',
      restaurants: 32
    },
    {
      id: 3,
      title: 'FLAT ₹75 OFF',
      description: 'On first order | Use code NEW75',
      color: 'bg-purple-500',
      restaurants: 28
    },
    {
      id: 4,
      title: 'BUY 1 GET 1',
      description: 'On selected items',
      color: 'bg-blue-500',
      restaurants: 15
    }
  ];

  const handleLocationSearch = () => {
    // Implement location search functionality
    console.log('Location search triggered');
    // You can integrate with Google Maps API or use browser geolocation
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader type="spinner" size="large" text="Loading delicious food..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {user ? `Welcome back, ${user.name}!` : 'Hungry?'}
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Order food from favourite restaurants near you.
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-2 shadow-lg">
                <div className="flex">
                  <input
                    type="text"
                    placeholder="Enter your delivery location"
                    className="flex-1 px-4 py-3 text-gray-900 rounded-l-lg focus:outline-none"
                    onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
                  />
                  <button 
                    onClick={handleLocationSearch}
                    className="bg-orange-500 text-white px-6 py-3 rounded-r-lg hover:bg-orange-600 transition-colors font-medium"
                  >
                    Find Food
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-yellow-400">⚠️</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  {error} Showing demo data.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Offers Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Best Offers for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offers.map(offer => (
              <div
                key={offer.id}
                className={`${offer.color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer`}
              >
                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-white text-opacity-90 mb-4">{offer.description}</p>
                <div className="flex items-center text-sm">
                  <span>{offer.restaurants}+ restaurants</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar">
            {['Delivery', 'Dining', 'Nightlife', 'Nutrition', 'Takeaway'].map(filter => (
              <button
                key={filter}
                className="flex flex-col items-center space-y-2 min-w-20 flex-shrink-0 group"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                  <span className="text-2xl">
                    {filter === 'Delivery' && '🚚'}
                    {filter === 'Dining' && '🍽️'}
                    {filter === 'Nightlife' && '🌙'}
                    {filter === 'Nutrition' && '🥗'}
                    {filter === 'Takeaway' && '📦'}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600">
                  {filter}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cuisines */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Cuisines</h2>
          {popularCuisines.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No cuisines available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {popularCuisines.map((cuisine, index) => (
                <Link
                  key={cuisine.name || index}
                  to={`/restaurants?cuisine=${cuisine.name}`}
                  className="group text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-shadow bg-gray-200">
                    {cuisine.image ? (
                      <img
                        src={cuisine.image}
                        alt={cuisine.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className="w-full h-full flex items-center justify-center bg-orange-100 text-orange-600 font-semibold text-sm">
                      {cuisine.name?.charAt(0) || '🍕'}
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600 block truncate">
                    {cuisine.name}
                  </span>
                  <span className="text-xs text-gray-500 block mt-1">
                    {cuisine.count || 0} places
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Top Restaurants</h2>
            <Link
              to="/restaurants"
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              View All →
            </Link>
          </div>
          {featuredRestaurants.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No restaurants available in your area.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredRestaurants.map(restaurant => (
                <Link
                  key={restaurant._id}
                  to={`/restaurant/${restaurant._id}`}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    {restaurant.images && restaurant.images[0] ? (
                      <img
                        src={restaurant.images[0].path ? `http://localhost:5000${restaurant.images[0].path}` : restaurant.images[0]}
                        alt={restaurant.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = '/default-restaurant.jpg';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400 text-4xl">🍽️</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white rounded-full p-1 shadow-md">
                      <span className="text-red-500">❤️</span>
                    </div>
                    {!restaurant.isOpen && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="text-white font-semibold bg-red-600 px-3 py-1 rounded">
                          Closed
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1 truncate">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2 truncate">
                      {Array.isArray(restaurant.cuisine) ? restaurant.cuisine.join(', ') : restaurant.cuisine}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <span className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded">
                          <span className="text-xs">⭐</span>
                          <span className="ml-1 font-medium">{restaurant.rating || '4.0'}</span>
                        </span>
                      </div>
                      <span>•</span>
                      <span>
                        {restaurant.deliveryTime?.min || 30}-{restaurant.deliveryTime?.max || 45} mins
                      </span>
                      <span>•</span>
                      <span>₹{restaurant.deliveryCharge || 0}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Get the Swiggy Clone App
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Order food from your favorite restaurants with just a few taps. 
                Fast delivery, exclusive offers, and much more!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <span className="mr-3 text-2xl">📱</span>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </button>
                <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <span className="mr-3 text-2xl">▶️</span>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src="/app-screenshot.png"
                  alt="Swiggy Clone App"
                  className="w-80 rounded-2xl shadow-2xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="w-80 h-96 bg-gray-200 rounded-2xl shadow-2xl flex items-center justify-center">
                  <span className="text-gray-400 text-2xl">📱 App Preview</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-orange-600">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning-Fast Delivery</h3>
              <p className="text-gray-600">
                Get your food delivered in 30 minutes or receive it for free*
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-orange-600">🍕</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Wide Variety</h3>
              <p className="text-gray-600">
                Choose from 5000+ restaurants and 50+ cuisines
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-orange-600">💳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Payments</h3>
              <p className="text-gray-600">
                Pay with credit cards, UPI, or cash on delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Home;