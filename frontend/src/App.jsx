

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './Context/AuthContext';
// import { CartProvider } from './Context/CartContext';
// import { FoodProvider } from './Context/FoodContext';
// import { RestaurantProvider } from './Context/RestaurantContext';
// import Header from './components/common/Header';
// import Footer from './components/common/Footer';
// import Home from './pages/Home';
// import Restaurants from './pages/Restaurants';
// import RestaurantPage from './pages/RestaurantPage';
// import Checkout from './pages/Checkout';
// import Orders from './pages/Orders';
// import Profile from './pages/Profile';
// import Login from './components/auth/Login';
// import Register from './components/auth/Register';
// import AddRestaurant from './components/restaurant/AddResraurant'; // Fixed typo
// import AddFood from './components/food/AddFood';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import MyRestaurant from './components/restaurant/MyRestaurant'; // Import MyRestaurant
// import './App.css';

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <RestaurantProvider>
//           <FoodProvider>
//             <CartProvider>
//               <div className="App">
//                 <Header />
//                 <main>
//                   <Routes>
//                     {/* Public Routes */}
//                     <Route path="/" element={<Home />} />
//                     <Route path="/restaurants" element={<Restaurants />} />
//                     <Route path="/restaurant/:id" element={<RestaurantPage />} />
//                     <Route path="/login" element={<Login />} />
//                     <Route path="/register" element={<Register />} />
                    
//                     {/* Protected Routes */}
//                     <Route 
//                       path="/profile" 
//                       element={
//                         <ProtectedRoute>
//                           <Profile />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/checkout" 
//                       element={
//                         <ProtectedRoute>
//                           <Checkout />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/orders" 
//                       element={
//                         <ProtectedRoute>
//                           <Orders />
//                         </ProtectedRoute>
//                       } 
//                     />
                    
//                     {/* Restaurant Owner Only Routes */}
//                     <Route 
//                       path="/add-restaurant" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <AddRestaurant />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/my-restaurants" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <MyRestaurant />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/restaurant/:restaurantId/add-food" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <AddFood />
//                         </ProtectedRoute>
//                       } 
//                     />
//                   </Routes>
//                 </main>
//                 <Footer />
//                 <Toaster 
//                   position="top-right"
//                   toastOptions={{
//                     duration: 4000,
//                     style: {
//                       background: '#363636',
//                       color: '#fff',
//                     },
//                   }}
//                 />
//               </div>
//             </CartProvider>
//           </FoodProvider>
//         </RestaurantProvider>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;


// // App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './Context/AuthContext';
// import { CartProvider } from './Context/CartContext';
// import { FoodProvider } from './Context/FoodContext';
// import { RestaurantProvider } from './Context/RestaurantContext';
// import Header from './components/common/Header';
// import Footer from './components/common/Footer';
// import Home from './pages/Home';
// import Restaurants from './pages/Restaurants';
// import RestaurantPage from './pages/RestaurantPage';
// import Checkout from './pages/Checkout';
// import Orders from './pages/Orders';
// import Profile from './pages/Profile';
// import Login from './components/auth/Login';
// import Register from './components/auth/Register';
// import AddRestaurant from './components/restaurant/AddResraurant';
// import AddFood from './components/food/AddFood';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import MyRestaurant from './components/restaurant/MyRestaurant';

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <RestaurantProvider>
//           <FoodProvider>
//             <CartProvider>
//               <div className="App min-h-screen bg-gray-50 flex flex-col">
//                 <Header />
//                 <main className="flex-1">
//                   <Routes>
//                     {/* Public Routes */}
//                     <Route path="/" element={<Home />} />
//                     <Route path="/restaurants" element={<Restaurants />} />
//                     <Route path="/restaurant/:id" element={<RestaurantPage />} />
//                     <Route path="/login" element={<Login />} />
//                     <Route path="/register" element={<Register />} />
                    
//                     {/* Protected Routes */}
//                     <Route 
//                       path="/profile" 
//                       element={
//                         <ProtectedRoute>
//                           <Profile />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/checkout" 
//                       element={
//                         <ProtectedRoute>
//                           <Checkout />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/orders" 
//                       element={
//                         <ProtectedRoute>
//                           <Orders />
//                         </ProtectedRoute>
//                       } 
//                     />
                    
//                     {/* Restaurant Owner Only Routes */}
//                     <Route 
//                       path="/add-restaurant" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <AddRestaurant />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/my-restaurants" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <MyRestaurant />
//                         </ProtectedRoute>
//                       } 
//                     />
//                     <Route 
//                       path="/restaurant/:restaurantId/add-food" 
//                       element={
//                         <ProtectedRoute requireRestaurantOwner={true}>
//                           <AddFood />
//                         </ProtectedRoute>
//                       } 
//                     />

//                     {/* 404 Page */}
//                     <Route 
//                       path="*" 
//                       element={
//                         <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                           <div className="text-center">
//                             <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
//                             <p className="text-xl text-gray-600 mb-8">Page not found</p>
//                             <button 
//                               onClick={() => window.history.back()}
//                               className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                             >
//                               Go Back
//                             </button>
//                           </div>
//                         </div>
//                       } 
//                     />
//                   </Routes>
//                 </main>
//                 <Footer />
//                 <Toaster 
//                   position="top-right"
//                   toastOptions={{
//                     duration: 4000,
//                     style: {
//                       background: '#1f2937',
//                       color: '#fff',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                     },
//                     success: {
//                       style: {
//                         background: '#059669',
//                       },
//                     },
//                     error: {
//                       style: {
//                         background: '#dc2626',
//                       },
//                     },
//                   }}
//                 />
//               </div>
//             </CartProvider>
//           </FoodProvider>
//         </RestaurantProvider>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;


// App.jsx - Enhanced Version


// import React, { useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './Context/AuthContext';
// import { CartProvider } from './Context/CartContext';
// import { FoodProvider } from './Context/FoodContext';
// import { RestaurantProvider } from './Context/RestaurantContext';
// import Header from './components/common/Header';
// import Footer from './components/common/Footer';
// import Home from './pages/Home';
// import Restaurants from './pages/Restaurants';
// import RestaurantPage from './pages/RestaurantPage';
// import Checkout from './pages/Checkout';
// import Orders from './pages/Orders';
// import Profile from './pages/Profile';
// import Login from './components/auth/Login';
// import Register from './components/auth/Register';
// import AddRestaurant from './components/restaurant/AddResraurant';
// import AddFood from './components/food/AddFood';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import MyRestaurant from './components/restaurant/MyRestaurant';

// // Scroll to top component
// const ScrollToTop = () => {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// };

// // Loading component
// const LoadingSpinner = () => (
//   <div className="min-h-screen flex items-center justify-center bg-gray-50">
//     <div className="text-center">
//       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//       <p className="mt-4 text-gray-600">Loading...</p>
//     </div>
//   </div>
// );

// // Error Boundary component
// class ErrorBoundary extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = { hasError: false };
//   }

//   static getDerivedStateFromError(error) {
//     return { hasError: true };
//   }

//   componentDidCatch(error, errorInfo) {
//     console.error('App Error:', error, errorInfo);
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-50">
//           <div className="text-center max-w-md mx-auto p-6">
//             <div className="text-6xl mb-4">😵</div>
//             <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
//             <p className="text-gray-600 mb-6">
//               We're sorry, but something went wrong. Please try refreshing the page.
//             </p>
//             <button
//               onClick={() => window.location.reload()}
//               className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               Refresh Page
//             </button>
//           </div>
//         </div>
//       );
//     }

//     return this.props.children;
//   }
// }

// function App() {
//   return (
//     <ErrorBoundary>
//       <Router>
//         <AuthProvider>
//           <RestaurantProvider>
//             <FoodProvider>
//               <CartProvider>
//                 <div className="App min-h-screen bg-gray-50 flex flex-col">
//                   <ScrollToTop />
//                   <Header />
//                   <main className="flex-1">
//                     <React.Suspense fallback={<LoadingSpinner />}>
//                       <Routes>
//                         {/* Public Routes */}
//                         <Route path="/" element={<Home />} />
//                         <Route path="/restaurants" element={<Restaurants />} />
//                         <Route path="/restaurant/:id" element={<RestaurantPage />} />
//                         <Route path="/login" element={<Login />} />
//                         <Route path="/register" element={<Register />} />
                        
//                         {/* Protected Routes */}
//                         <Route 
//                           path="/profile" 
//                           element={
//                             <ProtectedRoute>
//                               <Profile />
//                             </ProtectedRoute>
//                           } 
//                         />
//                         <Route 
//                           path="/checkout" 
//                           element={
//                             <ProtectedRoute>
//                               <Checkout />
//                             </ProtectedRoute>
//                           } 
//                         />
//                         <Route 
//                           path="/orders" 
//                           element={
//                             <ProtectedRoute>
//                               <Orders />
//                             </ProtectedRoute>
//                           } 
//                         />
                        
//                         {/* Restaurant Owner Only Routes */}
//                         <Route 
//                           path="/add-restaurant" 
//                           element={
//                             <ProtectedRoute requireRestaurantOwner={true}>
//                               <AddRestaurant />
//                             </ProtectedRoute>
//                           } 
//                         />
//                         <Route 
//                           path="/my-restaurants" 
//                           element={
//                             <ProtectedRoute requireRestaurantOwner={true}>
//                               <MyRestaurant />
//                             </ProtectedRoute>
//                           } 
//                         />
//                        <Route 
//   path="/add-food" 
//   element={
//     <ProtectedRoute requireRestaurantOwner={true}>
//       <AddFood />
//     </ProtectedRoute>
//   } 
// />
// <Route 
//   path="/restaurant/:restaurantId/add-food" 
//   element={
//     <ProtectedRoute requireRestaurantOwner={true}>
//       <AddFood />
//     </ProtectedRoute>
//   } 
// />
// <Route 
//   path="/restaurant/:restaurantId/edit-food/:foodId" 
//   element={
//     <ProtectedRoute requireRestaurantOwner={true}>
//       <AddFood />
//     </ProtectedRoute>
//   } 
// />

//                         {/* 404 Page */}
//                         <Route 
//                           path="*" 
//                           element={
//                             <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//                               <div className="text-center max-w-md">
//                                 <div className="text-9xl font-bold text-gray-300 mb-4">404</div>
//                                 <h1 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h1>
//                                 <p className="text-gray-600 mb-8">
//                                   The page you're looking for doesn't exist or has been moved.
//                                 </p>
//                                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                                   <button 
//                                     onClick={() => window.history.back()}
//                                     className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
//                                   >
//                                     Go Back
//                                   </button>
//                                   <button 
//                                     onClick={() => window.location.href = '/'}
//                                     className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                                   >
//                                     Go Home
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           } 
//                         />
//                       </Routes>
//                     </React.Suspense>
//                   </main>
//                   <Footer />
//                   <Toaster 
//                     position="top-right"
//                     toastOptions={{
//                       duration: 4000,
//                       style: {
//                         background: '#1f2937',
//                         color: '#fff',
//                         borderRadius: '8px',
//                         fontSize: '14px',
//                         padding: '12px 16px',
//                         boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
//                       },
//                       success: {
//                         style: {
//                           background: '#059669',
//                         },
//                         iconTheme: {
//                           primary: '#fff',
//                           secondary: '#059669',
//                         },
//                       },
//                       error: {
//                         style: {
//                           background: '#dc2626',
//                         },
//                         iconTheme: {
//                           primary: '#fff',
//                           secondary: '#dc2626',
//                         },
//                       },
//                       loading: {
//                         style: {
//                           background: '#4b5563',
//                         },
//                       },
//                     }}
//                   />
//                 </div>
//               </CartProvider>
//             </FoodProvider>
//           </RestaurantProvider>
//         </AuthProvider>
//       </Router>
//     </ErrorBoundary>
//   );
// }

// export default App;



import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './Context/AuthContext';
import { CartProvider } from './Context/CartContext';
import { FoodProvider } from './Context/FoodContext';
import { RestaurantProvider } from './Context/RestaurantContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import RestaurantPage from './pages/RestaurantPage';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AddRestaurant from './components/restaurant/AddResraurant';
import AddFood from './components/food/AddFood';
import ProtectedRoute from './components/common/ProtectedRoute';
import MyRestaurant from './components/restaurant/MyRestaurant';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

// Error Boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center max-w-md mx-auto p-6">
            <div className="text-6xl mb-4">😵</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
            <p className="text-gray-600 mb-6">
              We're sorry, but something went wrong. Please try refreshing the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <RestaurantProvider>
            <FoodProvider>
              <CartProvider>
                <div className="App min-h-screen bg-gray-50 flex flex-col">
                  <ScrollToTop />
                  <Header />
                  <main className="flex-1">
                    <React.Suspense fallback={<LoadingSpinner />}>
                      <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home />} />
                        <Route path="/restaurants" element={<Restaurants />} />
                        <Route path="/restaurant/:id" element={<RestaurantPage />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        
                        {/* Protected Routes */}
                        <Route 
                          path="/profile" 
                          element={
                            <ProtectedRoute>
                              <Profile />
                            </ProtectedRoute>
                          } 
                        />
                        <Route 
                          path="/checkout" 
                          element={
                            <ProtectedRoute>
                              <Checkout />
                            </ProtectedRoute>
                          } 
                        />
                        <Route 
                          path="/orders" 
                          element={
                            <ProtectedRoute>
                              <Orders />
                            </ProtectedRoute>
                          } 
                        />
                        
                        {/* Restaurant Owner Only Routes */}
                        <Route 
                          path="/add-restaurant" 
                          element={
                            <ProtectedRoute requireRestaurantOwner={true}>
                              <AddRestaurant />
                            </ProtectedRoute>
                          } 
                        />
                        <Route 
                          path="/my-restaurants" 
                          element={
                            <ProtectedRoute requireRestaurantOwner={true}>
                              <MyRestaurant />
                            </ProtectedRoute>
                          } 
                        />
                        
                        {/* Food Management Routes */}
                        <Route 
                          path="/add-food" 
                          element={
                            <ProtectedRoute requireRestaurantOwner={true}>
                              <AddFood />
                            </ProtectedRoute>
                          } 
                        />
                        <Route 
                          path="/restaurant/:restaurantId/add-food" 
                          element={
                            <ProtectedRoute requireRestaurantOwner={true}>
                              <AddFood />
                            </ProtectedRoute>
                          } 
                        />
                        <Route 
                          path="/restaurant/:restaurantId/edit-food/:foodId" 
                          element={
                            <ProtectedRoute requireRestaurantOwner={true}>
                              <AddFood />
                            </ProtectedRoute>
                          } 
                        />

                        {/* 404 Page */}
                        <Route 
                          path="*" 
                          element={
                            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                              <div className="text-center max-w-md">
                                <div className="text-9xl font-bold text-gray-300 mb-4">404</div>
                                <h1 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h1>
                                <p className="text-gray-600 mb-8">
                                  The page you're looking for doesn't exist or has been moved.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                  <button 
                                    onClick={() => window.history.back()}
                                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                  >
                                    Go Back
                                  </button>
                                  <button 
                                    onClick={() => window.location.href = '/'}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                  >
                                    Go Home
                                  </button>
                                </div>
                              </div>
                            </div>
                          } 
                        />
                      </Routes>
                    </React.Suspense>
                  </main>
                  <Footer />
                  <Toaster 
                    position="top-right"
                    toastOptions={{
                      duration: 4000,
                      style: {
                        background: '#1f2937',
                        color: '#fff',
                        borderRadius: '8px',
                        fontSize: '14px',
                        padding: '12px 16px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                      },
                      success: {
                        style: {
                          background: '#059669',
                        },
                        iconTheme: {
                          primary: '#fff',
                          secondary: '#059669',
                        },
                      },
                      error: {
                        style: {
                          background: '#dc2626',
                        },
                        iconTheme: {
                          primary: '#fff',
                          secondary: '#dc2626',
                        },
                      },
                      loading: {
                        style: {
                          background: '#4b5563',
                        },
                      },
                    }}
                  />
                </div>
              </CartProvider>
            </FoodProvider>
          </RestaurantProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;