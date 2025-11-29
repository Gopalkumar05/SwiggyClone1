import { apiService } from './api';

export const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    const response = await apiService.post('/orders', orderData);
    return response.data;
  },

  // Get all orders for user
  getOrders: async (filters = {}) => {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      ...otherFilters
    } = filters;

    const params = {
      page,
      limit,
      status,
      sortBy,
      sortOrder,
      ...otherFilters,
    };

    // Remove undefined parameters
    Object.keys(params).forEach(key => {
      if (params[key] === undefined || params[key] === '') {
        delete params[key];
      }
    });

    const response = await apiService.get('/orders', params);
    return response.data;
  },

  // Get order by ID
  getOrderById: async (orderId) => {
    const response = await apiService.get(`/orders/${orderId}`);
    return response.data;
  },

  // Get order by order ID (public ID)
  getOrderByOrderId: async (orderId) => {
    const response = await apiService.get(`/orders/order/${orderId}`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (orderId, status, notes = '') => {
    const response = await apiService.patch(`/orders/${orderId}/status`, {
      status,
      notes,
    });
    return response.data;
  },

  // Cancel order
  cancelOrder: async (orderId, reason = '') => {
    const response = await apiService.post(`/orders/${orderId}/cancel`, {
      reason,
    });
    return response.data;
  },

  // Rate order
  rateOrder: async (orderId, ratingData) => {
    const response = await apiService.post(`/orders/${orderId}/rate`, ratingData);
    return response.data;
  },

  // Track order
  trackOrder: async (orderId) => {
    const response = await apiService.get(`/orders/${orderId}/track`);
    return response.data;
  },

  // Get order history
  getOrderHistory: async (filters = {}) => {
    const response = await apiService.get('/orders/history', filters);
    return response.data;
  },

  // Reorder
  reorder: async (orderId) => {
    const response = await apiService.post(`/orders/${orderId}/reorder`);
    return response.data;
  },

  // Apply coupon to order
  applyCoupon: async (orderId, couponCode) => {
    const response = await apiService.post(`/orders/${orderId}/apply-coupon`, {
      couponCode,
    });
    return response.data;
  },

  // Remove coupon from order
  removeCoupon: async (orderId) => {
    const response = await apiService.delete(`/orders/${orderId}/coupon`);
    return response.data;
  },

  // Get delivery estimate
  getDeliveryEstimate: async (restaurantId, deliveryAddress) => {
    const response = await apiService.post('/orders/delivery-estimate', {
      restaurantId,
      deliveryAddress,
    });
    return response.data;
  },

  // Get order analytics (for restaurant owners)
  getOrderAnalytics: async (restaurantId, period = 'week') => {
    const response = await apiService.get(`/orders/analytics/${restaurantId}`, {
      period,
    });
    return response.data;
  },

  // Demo data for development
  getDemoOrders: async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const demoOrders = Array.from({ length: 8 }, (_, index) => {
      const statuses = ['placed', 'confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered', 'cancelled'];
      const status = statuses[index % statuses.length];
      
      return {
        _id: `order_${index + 1}`,
        orderId: `ORD${1000 + index}`,
        user: `user_${index + 1}`,
        restaurant: {
          _id: `restaurant_${(index % 3) + 1}`,
          name: `Demo Restaurant ${(index % 3) + 1}`,
          images: [`/demo/restaurant-${(index % 3) + 1}.jpg`],
        },
        items: [
          {
            food: {
              _id: `food_${index + 1}`,
              name: `Demo Food Item ${index + 1}`,
              price: 199 + (index * 50),
              discountPrice: index % 2 === 0 ? 179 + (index * 50) : null,
              images: ['/demo/food-1.jpg'],
            },
            quantity: (index % 3) + 1,
            price: 199 + (index * 50),
          },
        ],
        deliveryAddress: {
          type: 'home',
          address: '123 Main Street, Demo Area',
          landmark: 'Near Demo Landmark',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        totalAmount: 497 + (index * 100),
        deliveryCharge: 30,
        taxAmount: 25 + (index * 5),
        discountAmount: index % 2 === 0 ? 50 : 0,
        finalAmount: 502 + (index * 100),
        paymentMethod: index % 2 === 0 ? 'card' : 'cod',
        paymentStatus: index % 2 === 0 ? 'completed' : 'pending',
        orderStatus: status,
        deliveryPerson: status === 'on_the_way' ? {
          _id: `delivery_${index + 1}`,
          name: `Demo Delivery ${index + 1}`,
          phone: '+91 9876543210',
        } : null,
        estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        instructions: index % 3 === 0 ? 'Please call before delivery' : '',
        createdAt: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
      };
    });

    return {
      orders: demoOrders,
      total: demoOrders.length,
      totalPages: 1,
      currentPage: 1,
    };
  },

  getDemoOrderDetail: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 800));

    const order = {
      _id: orderId,
      orderId: 'ORD123456',
      user: 'user_1',
      restaurant: {
        _id: 'restaurant_1',
        name: 'Demo Restaurant',
        images: ['/demo/restaurant-1.jpg'],
        address: {
          street: '123 Food Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        contact: {
          phone: '+91 9876543210',
        },
      },
      items: [
        {
          food: {
            _id: 'food_1',
            name: 'Demo Burger',
            description: 'Delicious demo burger with fresh ingredients',
            price: 199,
            discountPrice: 179,
            images: ['/demo/food-1.jpg'],
            isVeg: false,
          },
          quantity: 2,
          price: 199,
          addons: [
            {
              name: 'Extra Cheese',
              price: 30,
            },
          ],
        },
        {
          food: {
            _id: 'food_2',
            name: 'Demo Fries',
            description: 'Crispy golden fries',
            price: 99,
            images: ['/demo/food-2.jpg'],
            isVeg: true,
          },
          quantity: 1,
          price: 99,
          addons: [],
        },
      ],
      deliveryAddress: {
        type: 'home',
        address: '123 Main Street, Demo Area',
        landmark: 'Near Demo Landmark',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
      },
      totalAmount: 497,
      deliveryCharge: 30,
      taxAmount: 25,
      discountAmount: 20,
      finalAmount: 532,
      paymentMethod: 'card',
      paymentStatus: 'completed',
      orderStatus: 'on_the_way',
      deliveryPerson: {
        _id: 'delivery_1',
        name: 'Demo Delivery Person',
        phone: '+91 9876543210',
        vehicle: 'Bike',
        vehicleNumber: 'MH01AB1234',
      },
      estimatedDelivery: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      instructions: 'Please call before delivery',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return order;
  },
};

export default orderService;