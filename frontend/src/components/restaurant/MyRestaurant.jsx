

// import React, { useState, useEffect } from 'react';
// import { useRestaurant } from '../../Context/RestaurantContext';
// import { Link } from 'react-router-dom';

// const MyRestaurant = () => {
//   const { 
//     restaurants, 
//     getRestaurants, 
//     deleteRestaurant, 
//     updateRestaurantStatus,
//     loading,
//     error 
//   } = useRestaurant();

//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');

//   useEffect(() => {
//     loadRestaurants();
//   }, []);

//   const loadRestaurants = async () => {
//     try {
//       await getRestaurants({ page: 1, limit: 50 });
//     } catch (error) {
//       console.error('Error loading restaurants:', error);
//     }
//   };

//   // Image URL helper function
//   const getImageUrl = (imagePath) => {
//     if (!imagePath) return null;
    
//     console.log('Original image path:', imagePath);
    
//     if (imagePath.startsWith('http')) {
//       return imagePath;
//     }
    
//     if (imagePath.startsWith('/')) {
//       return `http://localhost:5000${imagePath}`;
//     }
    
//     return `http://localhost:5000/uploads/${imagePath}`;
//   };

//   const handleDeleteRestaurant = async (restaurantId, restaurantName) => {
//     if (window.confirm(`Are you sure you want to delete "${restaurantName}"? This action cannot be undone.`)) {
//       try {
//         await deleteRestaurant(restaurantId);
//         alert('Restaurant deleted successfully!');
//         loadRestaurants(); // Refresh list
//       } catch (error) {
//         alert(`Error deleting restaurant: ${error.message}`);
//       }
//     }
//   };

//   const handleToggleStatus = async (restaurantId, currentStatus, restaurantName) => {
//     const newStatus = !currentStatus;
//     try {
//       await updateRestaurantStatus(restaurantId, { isOpen: newStatus });
//       alert(`Restaurant ${newStatus ? 'opened' : 'closed'} successfully!`);
//       loadRestaurants(); // Refresh list
//     } catch (error) {
//       alert(`Error updating restaurant status: ${error.message}`);
//     }
//   };

//   // Filter restaurants
//   const filteredRestaurants = restaurants.filter(restaurant => {
//     const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          restaurant.cuisine.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
    
//     const matchesStatus = statusFilter === 'all' || 
//                          (statusFilter === 'open' && restaurant.isOpen) ||
//                          (statusFilter === 'closed' && !restaurant.isOpen);

//     return matchesSearch && matchesStatus;
//   });

//   // Stats calculation
//   const stats = {
//     total: restaurants.length,
//     open: restaurants.filter(r => r.isOpen).length,
//     closed: restaurants.filter(r => !r.isOpen).length,
//     active: restaurants.filter(r => r.isActive).length
//   };

//   if (loading && restaurants.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your restaurants...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">My Restaurants</h1>
//               <p className="mt-2 text-sm text-gray-600">
//                 Manage your restaurant profiles and settings
//               </p>
//             </div>
//             <div className="mt-4 md:mt-0">
//               <Link
//                 to="/add-restaurant"
//                 className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//               >
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//                 Add New Restaurant
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Total Restaurants</dt>
//               <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.total}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Open Now</dt>
//               <dd className="mt-1 text-3xl font-semibold text-green-600">{stats.open}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Closed</dt>
//               <dd className="mt-1 text-3xl font-semibold text-red-600">{stats.closed}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Active</dt>
//               <dd className="mt-1 text-3xl font-semibold text-blue-600">{stats.active}</dd>
//             </div>
//           </div>
//         </div>

//         {/* Filters and Search */}
//         <div className="bg-white shadow rounded-lg mb-6">
//           <div className="px-4 py-5 sm:p-6">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
//               {/* Search */}
//               <div className="flex-1 max-w-md">
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <input
//                     type="text"
//                     placeholder="Search restaurants or cuisines..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
//                   />
//                 </div>
//               </div>

//               {/* Status Filter */}
//               <div className="flex space-x-2">
//                 <select
//                   value={statusFilter}
//                   onChange={(e) => setStatusFilter(e.target.value)}
//                   className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
//                 >
//                   <option value="all">All Status</option>
//                   <option value="open">Open</option>
//                   <option value="closed">Closed</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
//             <div className="flex">
//               <div className="flex-shrink-0">
//                 <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <div className="ml-3">
//                 <h3 className="text-sm font-medium text-red-800">Error</h3>
//                 <p className="text-sm text-red-600 mt-1">{error}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Restaurants Grid */}
//         {filteredRestaurants.length === 0 ? (
//           <div className="bg-white shadow rounded-lg p-12 text-center">
//             <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//             </svg>
//             <h3 className="mt-4 text-lg font-medium text-gray-900">No restaurants found</h3>
//             <p className="mt-2 text-sm text-gray-500">
//               {searchTerm || statusFilter !== 'all' 
//                 ? 'Try adjusting your search or filter criteria.'
//                 : 'Get started by creating your first restaurant.'
//               }
//             </p>
//             {!searchTerm && statusFilter === 'all' && (
//               <div className="mt-6">
//                 <Link
//                   to="/add-restaurant"
//                   className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//                 >
//                   Add Your First Restaurant
//                 </Link>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredRestaurants.map((restaurant, index) => (
//               <div key={restaurant._id || index} className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                 {/* Restaurant Image */}
//                 <div className="h-48 bg-gray-200 relative">
//                   {restaurant.images && restaurant.images.length > 0 ? (
//                     <>
//                       <img
//                         src={getImageUrl(restaurant.images[0].url)}
//                         alt={restaurant.name}
//                         className="w-full h-full object-cover"
//                         onError={(e) => {
//                           console.error('❌ Image failed to load:', {
//                             url: restaurant.images[0].url,
//                             fullUrl: getImageUrl(restaurant.images[0].url),
//                             restaurant: restaurant.name
//                           });
//                           e.target.style.display = 'none';
//                           // Show fallback when image fails
//                           e.target.nextSibling.style.display = 'flex';
//                         }}
//                       />
//                       {/* Fallback background agar image load na ho */}
//                       <div 
//                         className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center hidden"
//                         style={{ display: 'none' }}
//                       >
//                         <svg className="w-16 h-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     </>
//                   ) : (
//                     <div className="w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">
//                       <svg className="w-16 h-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                       </svg>
//                     </div>
//                   )}
//                   <div className="absolute top-4 right-4">
//                     <span
//                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                         restaurant.isOpen
//                           ? 'bg-green-100 text-green-800'
//                           : 'bg-red-100 text-red-800'
//                       }`}
//                     >
//                       {restaurant.isOpen ? 'Open' : 'Closed'}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Restaurant Info */}
//                 <div className="p-6">
//                   <div className="flex items-start justify-between">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-semibold text-gray-900 truncate">
//                         {restaurant.name}
//                       </h3>
//                       <p className="mt-1 text-sm text-gray-500 line-clamp-2">
//                         {restaurant.description || 'No description available'}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Cuisine Tags */}
//                   <div className="mt-3 flex flex-wrap gap-1">
//                     {restaurant.cuisine && restaurant.cuisine.slice(0, 3).map((cuisine, idx) => (
//                       <span
//                         key={idx}
//                         className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800"
//                       >
//                         {cuisine}
//                       </span>
//                     ))}
//                     {restaurant.cuisine && restaurant.cuisine.length > 3 && (
//                       <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                         +{restaurant.cuisine.length - 3} more
//                       </span>
//                     )}
//                   </div>

//                   {/* Restaurant Details */}
//                   <div className="mt-4 space-y-2">
//                     <div className="flex items-center text-sm text-gray-500">
//                       <svg className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                       </svg>
//                       {restaurant.address?.city || 'N/A'}, {restaurant.address?.state || 'N/A'}
//                     </div>
//                     <div className="flex items-center text-sm text-gray-500">
//                       <svg className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                       </svg>
//                       {restaurant.deliveryTime?.min || '30'}-{restaurant.deliveryTime?.max || '45'} min
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="mt-6 flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
//                     <Link
//                       to={`/restaurant/${restaurant._id}/edit`}
//                       className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//                     >
//                       <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                       </svg>
//                       Edit
//                     </Link>
//                     <button
//                       onClick={() => handleToggleStatus(restaurant._id, restaurant.isOpen, restaurant.name)}
//                       className={`flex-1 inline-flex justify-center items-center px-3 py-2 border shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 ${
//                         restaurant.isOpen
//                           ? 'border-red-300 text-red-700 bg-red-50 hover:bg-red-100'
//                           : 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'
//                       }`}
//                     >
//                       <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         {restaurant.isOpen ? (
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                         ) : (
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                         )}
//                       </svg>
//                       {restaurant.isOpen ? 'Close' : 'Open'}
//                     </button>
//                     <button
//                       onClick={() => handleDeleteRestaurant(restaurant._id, restaurant.name)}
//                       className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                     >
//                       <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                       </svg>
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Loading State */}
//         {loading && restaurants.length > 0 && (
//           <div className="mt-6 text-center">
//             <div className="inline-flex items-center">
//               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
//               <span className="ml-2 text-gray-600">Loading more restaurants...</span>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyRestaurant;



// import React, { useState, useEffect } from 'react';
// import { useRestaurant } from '../../Context/RestaurantContext';
// import { Link, useNavigate } from 'react-router-dom';

// const MyRestaurant = () => {
//   const { 
//     restaurants, 
//     getRestaurants, 
//     deleteRestaurant, 
//     updateRestaurantStatus,
//     loading,
//     error,
//     clearError
//   } = useRestaurant();

//   const navigate = useNavigate();
  
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [actionLoading, setActionLoading] = useState(null);

//   useEffect(() => {
//     loadRestaurants();
//   }, []);

//   const loadRestaurants = async () => {
//     try {
//       clearError();
//       await getRestaurants({ page: 1, limit: 50 });
//     } catch (error) {
//       console.error('Error loading restaurants:', error);
//     }
//   };

//   // Image URL helper function
//   const getImageUrl = (imagePath) => {
//     if (!imagePath) return null;
    
//     if (imagePath.startsWith('http')) {
//       return imagePath;
//     }
    
//     if (imagePath.startsWith('/')) {
//       return `http://localhost:5000${imagePath}`;
//     }
    
//     return `http://localhost:5000/uploads/${imagePath}`;
//   };

//   const handleDeleteRestaurant = async (restaurantId, restaurantName) => {
//     if (window.confirm(`Are you sure you want to delete "${restaurantName}"? This action cannot be undone.`)) {
//       try {
//         setActionLoading(restaurantId);
//         clearError();
//         await deleteRestaurant(restaurantId);
//         alert('Restaurant deleted successfully!');
//         // Context should automatically update the restaurants list
//         await loadRestaurants(); // Refresh list to ensure consistency
//       } catch (error) {
//         alert(`Error deleting restaurant: ${error.message}`);
//       } finally {
//         setActionLoading(null);
//       }
//     }
//   };

//   const handleToggleStatus = async (restaurantId, currentStatus, restaurantName) => {
//     try {
//       setActionLoading(`status-${restaurantId}`);
//       clearError();
//       await updateRestaurantStatus(restaurantId, { isOpen: !currentStatus });
//       alert(`Restaurant ${!currentStatus ? 'opened' : 'closed'} successfully!`);
//       // Context should automatically update the restaurant status
//       await loadRestaurants(); // Refresh list to ensure consistency
//     } catch (error) {
//       alert(`Error updating restaurant status: ${error.message}`);
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   const handleEditRestaurant = (restaurantId) => {
//     navigate(`/restaurant/${restaurantId}/edit`);
//   };

// // Filter restaurants
// const filteredRestaurants = (restaurants || [])
//   .filter(restaurant => restaurant) 
//   .filter(restaurant => {
//     const matchesSearch =
//       restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (restaurant.cuisine &&
//         restaurant.cuisine.some(c =>
//           c.toLowerCase().includes(searchTerm.toLowerCase())
//         ));

//     const matchesStatus =
//       statusFilter === 'all' ||
//       (statusFilter === 'open' && restaurant.isOpen) ||
//       (statusFilter === 'closed' && !restaurant.isOpen);

//     return matchesSearch && matchesStatus;
//   });


//   // Stats calculation
//   const stats = {
//     total: restaurants.length,
//     open: restaurants.filter(r => r.isOpen).length,
//     closed: restaurants.filter(r => !r.isOpen).length,
//     active: restaurants.filter(r => r.isActive).length
//   };

//   if (loading && restaurants.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your restaurants...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">My Restaurants</h1>
//               <p className="mt-2 text-sm text-gray-600">
//                 Manage your restaurant profiles and settings
//               </p>
//             </div>
//             <div className="mt-4 md:mt-0">
//               <Link
//                 to="/add-restaurant"
//                 className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//               >
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//                 Add New Restaurant
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Total Restaurants</dt>
//               <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.total}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Open Now</dt>
//               <dd className="mt-1 text-3xl font-semibold text-green-600">{stats.open}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Closed</dt>
//               <dd className="mt-1 text-3xl font-semibold text-red-600">{stats.closed}</dd>
//             </div>
//           </div>
//           <div className="bg-white overflow-hidden shadow rounded-lg">
//             <div className="px-4 py-5 sm:p-6">
//               <dt className="text-sm font-medium text-gray-500 truncate">Active</dt>
//               <dd className="mt-1 text-3xl font-semibold text-blue-600">{stats.active}</dd>
//             </div>
//           </div>
//         </div>

//         {/* Filters and Search */}
//         <div className="bg-white shadow rounded-lg mb-6">
//           <div className="px-4 py-5 sm:p-6">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
//               {/* Search */}
//               <div className="flex-1 max-w-md">
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <input
//                     type="text"
//                     placeholder="Search restaurants or cuisines..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
//                   />
//                 </div>
//               </div>

//               {/* Status Filter */}
//               <div className="flex space-x-2">
//                 <select
//                   value={statusFilter}
//                   onChange={(e) => setStatusFilter(e.target.value)}
//                   className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
//                 >
//                   <option value="all">All Status</option>
//                   <option value="open">Open</option>
//                   <option value="closed">Closed</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
//             <div className="flex">
//               <div className="flex-shrink-0">
//                 <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <div className="ml-3">
//                 <h3 className="text-sm font-medium text-red-800">Error</h3>
//                 <p className="text-sm text-red-600 mt-1">{error}</p>
//               </div>
//               <div className="ml-auto pl-3">
//                 <div className="-mx-1.5 -my-1.5">
//                   <button
//                     onClick={clearError}
//                     className="inline-flex bg-red-50 rounded-md p-1.5 text-red-500 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-50 focus:ring-red-600"
//                   >
//                     <span className="sr-only">Dismiss</span>
//                     <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Restaurants Grid */}
//         {filteredRestaurants.length === 0 ? (
//           <div className="bg-white shadow rounded-lg p-12 text-center">
//             <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//             </svg>
//             <h3 className="mt-4 text-lg font-medium text-gray-900">No restaurants found</h3>
//             <p className="mt-2 text-sm text-gray-500">
//               {searchTerm || statusFilter !== 'all' 
//                 ? 'Try adjusting your search or filter criteria.'
//                 : 'Get started by creating your first restaurant.'
//               }
//             </p>
//             {!searchTerm && statusFilter === 'all' && (
//               <div className="mt-6">
//                 <Link
//                   to="/add-restaurant"
//                   className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//                 >
//                   Add Your First Restaurant
//                 </Link>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredRestaurants.map((restaurant, index) => (
//               <div key={restaurant._id || index} className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                 {/* Restaurant Image */}
//                 <div className="h-48 bg-gray-200 relative">
//                   {restaurant.images && restaurant.images.length > 0 ? (
//                     <>
//                       <img
//                         src={getImageUrl(restaurant.images[0].url)}
//                         alt={restaurant.name}
//                         className="w-full h-full object-cover"
//                         onError={(e) => {
//                           e.target.style.display = 'none';
//                           e.target.nextSibling.style.display = 'flex';
//                         }}
//                       />
//                       {/* Fallback background when image fails to load */}
//                       <div 
//                         className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center hidden"
//                         style={{ display: 'none' }}
//                       >
//                         <svg className="w-16 h-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     </>
//                   ) : (
//                     <div className="w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">
//                       <svg className="w-16 h-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                       </svg>
//                     </div>
//                   )}
//                   <div className="absolute top-4 right-4">
//                     <span
//                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                         restaurant.isOpen
//                           ? 'bg-green-100 text-green-800'
//                           : 'bg-red-100 text-red-800'
//                       }`}
//                     >
//                       {restaurant.isOpen ? 'Open' : 'Closed'}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Restaurant Info */}
//                 <div className="p-6">
//                   <div className="flex items-start justify-between">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-semibold text-gray-900 truncate">
//                         {restaurant.name}
//                       </h3>
//                       <p className="mt-1 text-sm text-gray-500 line-clamp-2">
//                         {restaurant.description || 'No description available'}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Cuisine Tags */}
//                   <div className="mt-3 flex flex-wrap gap-1">
//                     {restaurant.cuisine && restaurant.cuisine.slice(0, 3).map((cuisine, idx) => (
//                       <span
//                         key={idx}
//                         className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800"
//                       >
//                         {cuisine}
//                       </span>
//                     ))}
//                     {restaurant.cuisine && restaurant.cuisine.length > 3 && (
//                       <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                         +{restaurant.cuisine.length - 3} more
//                       </span>
//                     )}
//                   </div>

//                   {/* Restaurant Details */}
//                   <div className="mt-4 space-y-2">
//                     <div className="flex items-center text-sm text-gray-500">
//                       <svg className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                       </svg>
//                       {restaurant.address?.city || 'N/A'}, {restaurant.address?.state || 'N/A'}
//                     </div>
//                     <div className="flex items-center text-sm text-gray-500">
//                       <svg className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                       </svg>
//                       {restaurant.deliveryTime?.min || '30'}-{restaurant.deliveryTime?.max || '45'} min
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="mt-6 flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
//                     <button
//                       onClick={() => handleEditRestaurant(restaurant._id)}
//                       disabled={actionLoading === restaurant._id}
//                       className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {actionLoading === restaurant._id ? (
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
//                       ) : (
//                         <>
//                           <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                           </svg>
//                           Edit
//                         </>
//                       )}
//                     </button>
//                     <button
//                       onClick={() => handleToggleStatus(restaurant._id, restaurant.isOpen, restaurant.name)}
//                       disabled={actionLoading === `status-${restaurant._id}`}
//                       className={`flex-1 inline-flex justify-center items-center px-3 py-2 border shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed ${
//                         restaurant.isOpen
//                           ? 'border-red-300 text-red-700 bg-red-50 hover:bg-red-100'
//                           : 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'
//                       }`}
//                     >
//                       {actionLoading === `status-${restaurant._id}` ? (
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
//                       ) : (
//                         <>
//                           <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             {restaurant.isOpen ? (
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             ) : (
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                             )}
//                           </svg>
//                           {restaurant.isOpen ? 'Close' : 'Open'}
//                         </>
//                       )}
//                     </button>
//                     <button
//                       onClick={() => handleDeleteRestaurant(restaurant._id, restaurant.name)}
//                       disabled={actionLoading === restaurant._id}
//                       className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {actionLoading === restaurant._id ? (
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
//                       ) : (
//                         <>
//                           <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                           </svg>
//                           Delete
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Loading State */}
//         {loading && restaurants.length > 0 && (
//           <div className="mt-6 text-center">
//             <div className="inline-flex items-center">
//               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
//               <span className="ml-2 text-gray-600">Loading more restaurants...</span>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyRestaurant;


import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../../Context/RestaurantContext';
import { Link, useNavigate } from 'react-router-dom';

const MyRestaurant = () => {
  const { 
    userRestaurants, 
    loadUserRestaurants,
    deleteRestaurant, 
    updateRestaurantStatus,
    loading,
    error,
    clearError
  } = useRestaurant();

  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      clearError();
      await loadUserRestaurants();
    } catch (error) {
      console.error('Error loading restaurants:', error);
    }
  };

  // Image URL helper
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/')) return `http://localhost:5000${imagePath}`;

    return `http://localhost:5000/uploads/${imagePath}`;
  };

  // Delete Restaurant
  const handleDeleteRestaurant = async (restaurantId, restaurantName) => {
    if (!restaurantId) return alert("Restaurant ID missing!");

    if (window.confirm(`Are you sure you want to delete "${restaurantName}"?`)) {
      try {
        setActionLoading(restaurantId);
        clearError();
        await deleteRestaurant(restaurantId);
        alert('Restaurant deleted successfully!');
        await loadRestaurants();
      } catch (error) {
        alert(`Error deleting restaurant: ${error.message}`);
      } finally {
        setActionLoading(null);
      }
    }
  };

  // Toggle Restaurant Open/Close
  const handleToggleStatus = async (restaurantId, currentStatus) => {
    if (!restaurantId) return alert("Restaurant ID missing!");

    try {
      setActionLoading(`status-${restaurantId}`);
      clearError();
      await updateRestaurantStatus(restaurantId, { isOpen: !currentStatus });
      await loadRestaurants();
    } catch (error) {
      alert(`Error updating status: ${error.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleEditRestaurant = (restaurantId) => {
    if (!restaurantId) return;
    navigate(`/restaurant/${restaurantId}/edit`);
  };

  // FILTER RESTAURANTS
  const filteredRestaurants = (userRestaurants || [])
    .filter(r => r?._id)
    .filter(restaurant => {
      const matchSearch =
        restaurant.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine?.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'open' && restaurant.isOpen) ||
        (statusFilter === 'closed' && !restaurant.isOpen);

      return matchSearch && matchStatus;
    });

  // STATS
  const stats = {
    total: userRestaurants.length,
    open: userRestaurants.filter(r => r.isOpen).length,
    closed: userRestaurants.filter(r => !r.isOpen).length,
    active: userRestaurants.filter(r => r.isActive).length,
  };

  // LOADING SCREEN
  if (loading && userRestaurants.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-b-2 border-orange-600 rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your restaurants...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Restaurants</h1>
              <p className="text-sm text-gray-600">Manage your restaurant listings</p>
            </div>

            <Link
              to="/add-restaurant"
              className="px-4 py-2 bg-orange-600 text-white rounded-md shadow hover:bg-orange-700"
            >
              + Add Restaurant
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Restaurants", value: stats.total },
            { label: "Open Now", value: stats.open, color: "text-green-600" },
            { label: "Closed", value: stats.closed, color: "text-red-600" },
            { label: "Active", value: stats.active, color: "text-blue-600" }
          ].map((item, idx) => (
            <div key={idx} className="bg-white shadow rounded-lg p-5">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className={`text-3xl font-semibold ${item.color || "text-gray-900"}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* SEARCH + FILTER */}
        <div className="bg-white shadow rounded-lg p-5 mb-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            
            <input
              type="text"
              placeholder="Search restaurants..."
              className="border rounded-md px-3 py-2 w-full md:w-1/2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="border rounded-md px-3 py-2"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>

          </div>
        </div>

        {/* ERROR BOX */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-md">
            <div className="flex justify-between">
              <p className="text-red-700">{error}</p>
              <button onClick={clearError} className="text-red-500">X</button>
            </div>
          </div>
        )}

        {/* RESTAURANT LIST */}
        {filteredRestaurants.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900">No restaurants found</h3>
            <p className="text-sm text-gray-500 mt-2">
              {searchTerm ? "Try different keywords." : "Add your first restaurant."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredRestaurants.map((restaurant) => (
              <div key={restaurant._id} className="bg-white shadow-lg rounded-lg overflow-hidden">

                {/* IMAGE */}
                <div className="h-48 bg-gray-200 relative">
                  <img
                    src={getImageUrl(restaurant.images?.[0]?.url)}
                    className="w-full h-full object-cover"
                    alt={restaurant.name}
                  />
                  <span className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium 
                    ${restaurant.isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {restaurant.isOpen ? "Open" : "Closed"}
                  </span>
                </div>

                {/* INFO */}
                <div className="p-6">

                  <h3 className="text-lg font-semibold">{restaurant.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{restaurant.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {restaurant.cuisine?.slice(0, 3).map((c, idx) => (
                      <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                        {c}
                      </span>
                    ))}
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-6 flex gap-2">

                    <button
                      onClick={() => handleEditRestaurant(restaurant._id)}
                      className="flex-1 py-2 border rounded-md text-gray-700 bg-white hover:bg-gray-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleToggleStatus(restaurant._id, restaurant.isOpen)}
                      className={`flex-1 py-2 border rounded-md ${
                        restaurant.isOpen
                          ? "text-red-600 bg-red-50 hover:bg-red-100"
                          : "text-green-600 bg-green-50 hover:bg-green-100"
                      }`}
                    >
                      {restaurant.isOpen ? "Close" : "Open"}
                    </button>

                    <button
                      onClick={() => handleDeleteRestaurant(restaurant._id, restaurant.name)}
                      className="flex-1 py-2 border border-red-300 text-red-700 bg-red-50 hover:bg-red-100 rounded-md"
                    >
                      Delete
                    </button>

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

export default MyRestaurant;
