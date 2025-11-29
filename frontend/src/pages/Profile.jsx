
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../Context/AuthContext';
// import { Link, useNavigate } from 'react-router-dom';

// const Profile = () => {
//   const { user, updateProfile, logout } = useAuth();
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     avatar: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   // Initialize form data when user changes
//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user?.name || '',
//         email: user?.email || '',
//         phone: user?.phone || '',
//         avatar: user?.avatar || ''
//       });
//     }
//   }, [user]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     try {
//       await updateProfile(formData);
//       setIsEditing(false);
//     } catch (error) {
//       console.error('Error updating profile:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData({
//       name: user?.name || '',
//       email: user?.email || '',
//       phone: user?.phone || '',
//       avatar: user?.avatar || ''
//     });
//     setIsEditing(false);
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   // Check if user is restaurant owner or admin
//   const isRestaurantOwner = user?.role === 'restaurant_owner';
//   const isAdmin = user?.role === 'admin';
//   const showRestaurantFeatures = isRestaurantOwner || isAdmin;

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-lg text-gray-600">Loading...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
//           <p className="text-gray-600 mt-2">Manage your account information</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           {/* Profile Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <div className="text-center">
//                 {/* Avatar */}
//                 <div className="relative inline-block">
//                   <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
//                     {user?.avatar ? (
//                       <img
//                         src={user.avatar}
//                         alt={user.name}
//                         className="w-full h-full rounded-full object-cover"
//                       />
//                     ) : (
//                       user?.name?.charAt(0).toUpperCase()
//                     )}
//                   </div>
//                   {isEditing && (
//                     <button className="absolute bottom-0 right-0 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm hover:bg-gray-700 transition duration-200">
//                       ✎
//                     </button>
//                   )}
//                 </div>

//                 <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
//                 <p className="text-gray-600 text-sm mt-1">{user?.email}</p>
//                 <p className="text-gray-500 text-sm mt-1">{user?.phone || 'Not provided'}</p>

//                 {/* Account Type Badge */}
//                 <div className="mt-3">
//                   <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
//                     user?.role === 'restaurant_owner'
//                       ? 'bg-purple-100 text-purple-800'
//                       : user?.role === 'admin'
//                       ? 'bg-red-100 text-red-800'
//                       : 'bg-blue-100 text-blue-800'
//                   }`}>
//                     {user?.role === 'restaurant_owner' ? 'Restaurant Owner' : 
//                      user?.role === 'admin' ? 'Administrator' : 'Customer'}
//                   </span>
//                 </div>

//                 {/* Add Restaurant Button for Restaurant Owners & Admin */}
//                 {showRestaurantFeatures && (
//                   <Link
//                     to="/add-restaurant"
//                     className="mt-4 w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition duration-200 flex items-center justify-center text-sm font-medium"
//                   >
//                     <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                     </svg>
//                     Add New Restaurant
//                   </Link>
//                 )}
//               </div>

//               {/* Navigation */}
//               <nav className="mt-6 space-y-2">
//                 <button className="w-full text-left px-3 py-2 rounded-md bg-orange-100 text-orange-700 font-medium flex items-center">
//                   <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                   </svg>
//                   Profile Information
//                 </button>
                
//                 {/* Restaurant Owner & Admin Specific Links */}
//                 {showRestaurantFeatures && (
//                   <>
//                     <Link
//                       to="/my-restaurants"
//                       className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//                       </svg>
//                       My Restaurants
//                     </Link>
                    
//                     <Link
//                       to="/manage-orders"
//                       className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                       </svg>
//                       Orders Management
//                     </Link>
                    
//                     <Link
//                       to="/analytics"
//                       className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
//                       </svg>
//                       Analytics
//                     </Link>

//                     <Link
//                       to="/add-food"
//                       className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                       Add Food Items
//                     </Link>
//                   </>
//                 )}
                
//                 <button className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center">
//                   <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                   </svg>
//                   Addresses
//                 </button>
                
//                 <button 
//                   onClick={handleLogout}
//                   className="w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50 flex items-center transition duration-200"
//                 >
//                   <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//                   </svg>
//                   Logout
//                 </button>
//               </nav>
//             </div>

//             {/* Quick Stats for Restaurant Owners & Admin */}
//             {showRestaurantFeatures && (
//               <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Restaurant Stats</h3>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600 text-sm">Active Restaurants</span>
//                     <span className="font-semibold text-orange-600">2</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600 text-sm">Total Orders</span>
//                     <span className="font-semibold text-orange-600">47</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600 text-sm">Pending Orders</span>
//                     <span className="font-semibold text-orange-600">3</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600 text-sm">Total Revenue</span>
//                     <span className="font-semibold text-orange-600">₹12,456</span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Profile Form & Main Content */}
//           <div className="lg:col-span-3">
//             {/* Profile Information Card */}
//             <div className="bg-white rounded-lg shadow-sm">
//               <div className="p-6 border-b border-gray-200">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
//                   {!isEditing ? (
//                     <button
//                       onClick={() => setIsEditing(true)}
//                       className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition duration-200 flex items-center"
//                     >
//                       <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                       </svg>
//                       Edit Profile
//                     </button>
//                   ) : (
//                     <div className="flex space-x-3">
//                       <button
//                         onClick={handleCancel}
//                         className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition duration-200"
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         onClick={handleSubmit}
//                         disabled={loading}
//                         className="px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 disabled:opacity-50 transition duration-200 flex items-center"
//                       >
//                         {loading ? (
//                           <>
//                             <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
//                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                             Saving...
//                           </>
//                         ) : (
//                           'Save Changes'
//                         )}
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <form onSubmit={handleSubmit} className="p-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Name */}
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                       Full Name
//                     </label>
//                     {isEditing ? (
//                       <input
//                         type="text"
//                         id="name"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
//                       />
//                     ) : (
//                       <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.name}</p>
//                     )}
//                   </div>

//                   {/* Email */}
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                       Email Address
//                     </label>
//                     {isEditing ? (
//                       <input
//                         type="email"
//                         id="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
//                       />
//                     ) : (
//                       <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.email}</p>
//                     )}
//                   </div>

//                   {/* Phone */}
//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
//                       Phone Number
//                     </label>
//                     {isEditing ? (
//                       <input
//                         type="tel"
//                         id="phone"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
//                       />
//                     ) : (
//                       <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.phone || 'Not provided'}</p>
//                     )}
//                   </div>

//                   {/* Account Created */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Member Since
//                     </label>
//                     <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
//                       {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
//                         year: 'numeric',
//                         month: 'long',
//                         day: 'numeric'
//                       }) : 'N/A'}
//                     </p>
//                   </div>
//                 </div>
//               </form>
//             </div>

//             {/* Restaurant Owner & Admin Quick Actions */}
//             {showRestaurantFeatures && (
//               <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                   <Link
//                     to="/add-restaurant"
//                     className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center hover:bg-orange-100 transition duration-200"
//                   >
//                     <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
//                       <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-orange-700">Add Restaurant</span>
//                   </Link>
                  
//                   <Link
//                     to="/add-food"
//                     className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center hover:bg-blue-100 transition duration-200"
//                   >
//                     <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
//                       <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-blue-700">Add Food Items</span>
//                   </Link>
                  
//                   <Link
//                     to="/manage-orders"
//                     className="bg-green-50 border border-green-200 rounded-lg p-4 text-center hover:bg-green-100 transition duration-200"
//                   >
//                     <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
//                       <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-green-700">Manage Orders</span>
//                   </Link>
                  
//                   <Link
//                     to="/my-restaurants"
//                     className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center hover:bg-purple-100 transition duration-200"
//                   >
//                     <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
//                       <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-purple-700">My Restaurants</span>
//                   </Link>
//                 </div>
//               </div>
//             )}

//             {/* Regular User Statistics */}
//             {!showRestaurantFeatures && (
//               <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition duration-200">
//                   <div className="text-2xl font-bold text-orange-600">12</div>
//                   <div className="text-gray-600 text-sm mt-1">Total Orders</div>
//                 </div>
//                 <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition duration-200">
//                   <div className="text-2xl font-bold text-orange-600">8</div>
//                   <div className="text-gray-600 text-sm mt-1">Favorite Restaurants</div>
//                 </div>
//                 <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition duration-200">
//                   <div className="text-2xl font-bold text-orange-600">₹4,567</div>
//                   <div className="text-gray-600 text-sm mt-1">Total Spent</div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;


import React, { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: ''
  });
  const [loading, setLoading] = useState(false);
  const [showRestaurantDialog, setShowRestaurantDialog] = useState(false);
  const navigate = useNavigate();

  // Initialize form data when user changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        avatar: user?.avatar || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      avatar: user?.avatar || ''
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // // Add Food Navigation Functions
  // const handleAddFood = () => {
  //   // If user has only one restaurant, navigate directly
  //   if (user.restaurants && user.restaurants.length === 1) {
  //     navigate(`/restaurant/${user.restaurants[0]._id}/add-food`);
  //   } else if (user.restaurants && user.restaurants.length > 1) {
  //     // Show restaurant selection dialog
  //     setShowRestaurantDialog(true);
  //   } else {
  //     // No restaurants, redirect to add restaurant first
  //     navigate('/add-food');
  //   }
  // };


// In your Profile component, update the handleAddFood function:
const handleAddFood = () => {
  console.log('🔄 Profile - handleAddFood called');
  console.log('📊 Profile - user restaurants:', user.restaurants);
  
  // If user has only one restaurant, navigate directly
  if (user.restaurants && user.restaurants.length === 1) {
    const restaurantId = user.restaurants[0]._id;
    console.log('✅ Profile - Navigating to single restaurant:', restaurantId);
    navigate(`/restaurant/${restaurantId}/add-food`);
  } else if (user.restaurants && user.restaurants.length > 1) {
    // Show restaurant selection dialog
    console.log('ℹ️ Profile - Showing restaurant selection dialog');
    setShowRestaurantDialog(true);
  } else {
    // No restaurants, redirect to add restaurant first
    console.log('❌ Profile - No restaurants found, redirecting to add-food');
    navigate('/add-food');
  }
};

  const handleSelectRestaurant = (restaurantId) => {
    navigate(`/restaurant/${restaurantId}/add-food`);
    setShowRestaurantDialog(false);
  };

  // Check if user is restaurant owner or admin
  const isRestaurantOwner = user?.role === 'restaurant_owner';
  const isAdmin = user?.role === 'admin';
  const showRestaurantFeatures = isRestaurantOwner || isAdmin;

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Restaurant Selection Dialog */}
        {showRestaurantDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Select Restaurant
              </h3>
              <p className="text-gray-600 mb-4">
                Choose a restaurant to add food items:
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {user.restaurants?.map(restaurant => (
                  <button
                    key={restaurant._id}
                    onClick={() => handleSelectRestaurant(restaurant._id)}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200"
                  >
                    <div className="font-medium text-gray-900">{restaurant.name}</div>
                    <div className="text-sm text-gray-600">{restaurant.address}</div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowRestaurantDialog(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="text-center">
                {/* Avatar */}
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      user?.name?.charAt(0).toUpperCase()
                    )}
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600 text-sm mt-1">{user?.email}</p>
                <p className="text-gray-500 text-sm mt-1">{user?.phone || 'Not provided'}</p>

                {/* Account Type Badge */}
                <div className="mt-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    user?.role === 'restaurant_owner'
                      ? 'bg-purple-100 text-purple-800'
                      : user?.role === 'admin'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {user?.role === 'restaurant_owner' ? 'Restaurant Owner' : 
                     user?.role === 'admin' ? 'Administrator' : 'Customer'}
                  </span>
                </div>

                {/* Add Restaurant Button for Restaurant Owners & Admin */}
                {showRestaurantFeatures && (
                  <Link
                    to="/add-restaurant"
                    className="mt-4 w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition duration-200 flex items-center justify-center text-sm font-medium"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add New Restaurant
                  </Link>
                )}
              </div>

              {/* Navigation */}
              <nav className="mt-6 space-y-2">
                <button className="w-full text-left px-3 py-2 rounded-md bg-orange-100 text-orange-700 font-medium flex items-center">
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Profile Information
                </button>
                
                {/* Restaurant Owner & Admin Specific Links */}
                {showRestaurantFeatures && (
                  <>
                    <Link
                      to="/my-restaurants"
                      className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
                    >
                      <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      My Restaurants
                    </Link>
                    
                    {/* Add Food Button with proper navigation */}
                    <button
                      onClick={handleAddFood}
                      className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
                    >
                      <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add Food Items
                    </button>
                    
                    <Link
                      to="/manage-orders"
                      className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 flex items-center transition duration-200"
                    >
                      <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Orders Management
                    </Link>
                  </>
                )}
                
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50 flex items-center transition duration-200"
                >
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Profile Form & Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Information Card */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition duration-200 flex items-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex space-x-3">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 disabled:opacity-50 transition duration-200 flex items-center"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                          </>
                        ) : (
                          'Save Changes'
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500 transition duration-200"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{user?.phone || 'Not provided'}</p>
                    )}
                  </div>

                  {/* Account Created */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Member Since
                    </label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'N/A'}
                    </p>
                  </div>
                </div>
              </form>
            </div>

            {/* Restaurant Owner & Admin Quick Actions */}
            {showRestaurantFeatures && (
              <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Link
                    to="/add-restaurant"
                    className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center hover:bg-orange-100 transition duration-200 group"
                  >
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-orange-600 transition duration-200">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-orange-700">Add Restaurant</span>
                  </Link>
                  
                  <button
                    onClick={handleAddFood}
                    className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center hover:bg-blue-100 transition duration-200 group"
                  >
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-600 transition duration-200">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-blue-700">Add Food Items</span>
                  </button>
                  
                  <Link
                    to="/my-restaurants"
                    className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center hover:bg-purple-100 transition duration-200 group"
                  >
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-600 transition duration-200">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-purple-700">My Restaurants</span>
                  </Link>
                  
                  <Link
                    to="/manage-orders"
                    className="bg-green-50 border border-green-200 rounded-lg p-4 text-center hover:bg-green-100 transition duration-200 group"
                  >
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-green-600 transition duration-200">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-green-700">Manage Orders</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;