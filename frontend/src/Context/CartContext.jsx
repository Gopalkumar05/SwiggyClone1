import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('swiggy_clone_cart');
    const savedRestaurant = localStorage.getItem('swiggy_clone_restaurant');
    
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error parsing saved cart:', error);
        localStorage.removeItem('swiggy_clone_cart');
      }
    }
    
    if (savedRestaurant) {
      try {
        const parsedRestaurant = JSON.parse(savedRestaurant);
        setRestaurant(parsedRestaurant);
      } catch (error) {
        console.error('Error parsing saved restaurant:', error);
        localStorage.removeItem('swiggy_clone_restaurant');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('swiggy_clone_cart', JSON.stringify(cartItems));
    localStorage.setItem('swiggy_clone_restaurant', JSON.stringify(restaurant));
  }, [cartItems, restaurant]);

  const addToCart = (food, restaurantInfo) => {
    setCartItems(prevItems => {
      // If adding from a different restaurant, clear the cart
      if (restaurant && restaurant._id !== restaurantInfo._id) {
        const confirmClear = window.confirm(
          `Your cart contains items from ${restaurant.name}. Would you like to clear the cart and add items from ${restaurantInfo.name}?`
        );
        
        if (confirmClear) {
          setRestaurant(restaurantInfo);
          return [{ food, quantity: 1, restaurant: restaurantInfo }];
        } else {
          return prevItems;
        }
      }

      // Set restaurant if it's the first item
      if (!restaurant) {
        setRestaurant(restaurantInfo);
      }

      // Check if item already exists in cart
      const existingItemIndex = prevItems.findIndex(
        item => item.food._id === food._id
      );

      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      } else {
        // Add new item to cart
        return [...prevItems, { food, quantity: 1, restaurant: restaurantInfo }];
      }
    });
  };

  const removeFromCart = (foodId) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.food._id !== foodId);
      
      // Clear restaurant if cart is empty
      if (updatedItems.length === 0) {
        setRestaurant(null);
      }
      
      return updatedItems;
    });
  };

  const updateQuantity = (foodId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(foodId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.food._id === foodId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurant(null);
  };

  const getItemQuantity = (foodId) => {
    const item = cartItems.find(item => item.food._id === foodId);
    return item ? item.quantity : 0;
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.food.discountPrice || item.food.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const getCartItemsByRestaurant = () => {
    return cartItems.reduce((acc, item) => {
      const restaurantId = item.restaurant._id;
      if (!acc[restaurantId]) {
        acc[restaurantId] = {
          restaurant: item.restaurant,
          items: []
        };
      }
      acc[restaurantId].items.push(item);
      return acc;
    }, {});
  };

  const canAddFromRestaurant = (restaurantId) => {
    if (!restaurant) return true;
    return restaurant._id === restaurantId;
  };

  const value = {
    // State
    cartItems,
    restaurant,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    
    // Getters
    getItemQuantity,
    getCartTotal,
    getCartCount,
    getCartItemsByRestaurant,
    canAddFromRestaurant,
    
    // Computed
    isEmpty: cartItems.length === 0,
    totalItems: getCartCount(),
    totalAmount: getCartTotal()
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;