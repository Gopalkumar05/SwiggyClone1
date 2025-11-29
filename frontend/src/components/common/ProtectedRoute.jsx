// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../Context/AuthContext';

// const ProtectedRoute = ({ 
//   children, 
//   requireRestaurantOwner = false,
//   requireAdmin = false 
// }) => {
//   const { user, isAuthenticated, loading } = useAuth();
//   const location = useLocation();

//   // Agar loading chal raha hai toh loading screen dikhao
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   // Agar authenticated nahi hai toh login page par redirect karo
//   if (!isAuthenticated) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // Agar restaurant owner ki requirement hai lekin user restaurant owner nahi hai
//   if (requireRestaurantOwner && user?.role !== 'restaurant_owner' && user?.role !== 'admin') {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   // Agar admin ki requirement hai lekin user admin nahi hai
//   if (requireAdmin && user?.role !== 'admin') {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   // Agar sab conditions satisfy hain toh children render karo
//   return children;
// };

// export default ProtectedRoute;


import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

const ProtectedRoute = ({ 
  children, 
  requireRestaurantOwner = false,
  requireAdmin = false 
}) => {
  const { user, isAuthenticated, loading, isInitialized } = useAuth();
  const location = useLocation();

  console.log('🛡️ ProtectedRoute check:', {
    loading,
    isInitialized,
    isAuthenticated,
    user: user?.email,
    hasToken: !!localStorage.getItem('token'),
    path: location.pathname
  });

  // Agar abhi tak initialization complete nahi hua hai
  if (!isInitialized || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Agar authenticated nahi hai toh login page par redirect karo
  if (!isAuthenticated) {
    console.log('❌ Not authenticated, redirecting to login');
    console.log('📝 Redirect details:', {
      currentPath: location.pathname,
      hasUser: !!user,
      hasToken: !!localStorage.getItem('token')
    });
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Agar restaurant owner ki requirement hai lekin user restaurant owner nahi hai
  if (requireRestaurantOwner && user?.role !== 'restaurant_owner' && user?.role !== 'admin') {
    console.log('🚫 User not authorized for restaurant owner features');
    return <Navigate to="/unauthorized" replace />;
  }

  // Agar admin ki requirement hai lekin user admin nahi hai
  if (requireAdmin && user?.role !== 'admin') {
    console.log('🚫 User not authorized for admin features');
    return <Navigate to="/unauthorized" replace />;
  }

  console.log('✅ Access granted to:', location.pathname);
  // Agar sab conditions satisfy hain toh children render karo
  return children;
};

export default ProtectedRoute;