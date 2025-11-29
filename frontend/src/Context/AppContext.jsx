import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [recentRestaurants, setRecentRestaurants] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [appSettings, setAppSettings] = useState({
    theme: 'light',
    language: 'en',
    notifications: true,
    locationAccess: true
  });
  const [loading, setLoading] = useState(false);

  // Load app data from localStorage on component mount
  useEffect(() => {
    const loadAppData = () => {
      try {
        const savedSearchHistory = localStorage.getItem('swiggy_search_history');
        const savedRecentRestaurants = localStorage.getItem('swiggy_recent_restaurants');
        const savedAppSettings = localStorage.getItem('swiggy_app_settings');

        if (savedSearchHistory) {
          setSearchHistory(JSON.parse(savedSearchHistory));
        }

        if (savedRecentRestaurants) {
          setRecentRestaurants(JSON.parse(savedRecentRestaurants));
        }

        if (savedAppSettings) {
          setAppSettings(JSON.parse(savedAppSettings));
        }
      } catch (error) {
        console.error('Error loading app data:', error);
      }
    };

    loadAppData();
  }, []);

  // Save app data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('swiggy_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('swiggy_recent_restaurants', JSON.stringify(recentRestaurants));
  }, [recentRestaurants]);

  useEffect(() => {
    localStorage.setItem('swiggy_app_settings', JSON.stringify(appSettings));
  }, [appSettings]);

  // Location Management
  const updateLocation = (newLocation) => {
    setLocation(newLocation);
  };

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
        return;
      }

      setLoading(true);
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newLocation = {
            latitude,
            longitude,
            address: 'Current Location'
          };
          setLocation(newLocation);
          setLoading(false);
          resolve(newLocation);
        },
        (error) => {
          setLoading(false);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  };

  // Search History Management
  const addToSearchHistory = (searchTerm) => {
    if (!searchTerm.trim()) return;

    setSearchHistory(prev => {
      const filtered = prev.filter(term => term !== searchTerm);
      const updated = [searchTerm, ...filtered].slice(0, 10); // Keep last 10 searches
      return updated;
    });
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  const removeFromSearchHistory = (searchTerm) => {
    setSearchHistory(prev => prev.filter(term => term !== searchTerm));
  };

  // Recent Restaurants Management
  const addToRecentRestaurants = (restaurant) => {
    setRecentRestaurants(prev => {
      const filtered = prev.filter(r => r._id !== restaurant._id);
      const updated = [restaurant, ...filtered].slice(0, 8); // Keep last 8 restaurants
      return updated;
    });
  };

  const clearRecentRestaurants = () => {
    setRecentRestaurants([]);
  };

  // Notifications Management
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification
    };

    setNotifications(prev => [newNotification, ...prev].slice(0, 50)); // Keep last 50 notifications
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const getUnreadNotificationCount = () => {
    return notifications.filter(notification => !notification.read).length;
  };

  // App Settings Management
  const updateAppSettings = (newSettings) => {
    setAppSettings(prev => ({ ...prev, ...newSettings }));
  };

  const toggleTheme = () => {
    setAppSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const toggleNotifications = () => {
    setAppSettings(prev => ({
      ...prev,
      notifications: !prev.notifications
    }));
  };

  // App State Management
  const setAppLoading = (isLoading) => {
    setLoading(isLoading);
  };

  const value = {
    // State
    location,
    searchHistory,
    recentRestaurants,
    notifications,
    appSettings,
    loading,

    // Location Actions
    updateLocation,
    getCurrentLocation,

    // Search History Actions
    addToSearchHistory,
    clearSearchHistory,
    removeFromSearchHistory,

    // Recent Restaurants Actions
    addToRecentRestaurants,
    clearRecentRestaurants,

    // Notifications Actions
    addNotification,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearNotifications,
    getUnreadNotificationCount,

    // App Settings Actions
    updateAppSettings,
    toggleTheme,
    toggleNotifications,

    // App State Actions
    setAppLoading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;