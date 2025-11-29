// components/restaurant/RestaurantDashboard.js
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

const RestaurantDashboard = () => {
  const { user } = useAuth();
  const { id } = useParams();

  // Check if current user is the owner of this restaurant
  const isOwner = user && user.role === 'restaurant_owner';

  if (!isOwner) {
    return (
      <div className="container">
        <div className="alert alert-warning">
          You don't have permission to access this page.
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-dashboard">
      <div className="dashboard-header">
        <h1>Restaurant Dashboard</h1>
        <p>Manage your restaurant and menu</p>
      </div>

      <div className="dashboard-actions">
        <Link 
          to={`/restaurant/${id}/add-food`}
          className="action-card"
        >
          <div className="action-icon">➕</div>
          <h3>Add New Food Item</h3>
          <p>Add new dishes to your menu</p>
        </Link>

        <Link 
          to={`/restaurant/${id}/edit`}
          className="action-card"
        >
          <div className="action-icon">✏️</div>
          <h3>Edit Restaurant</h3>
          <p>Update restaurant information</p>
        </Link>

        <div className="action-card">
          <div className="action-icon">📊</div>
          <h3>View Analytics</h3>
          <p>Check your restaurant performance</p>
        </div>

        <div className="action-card">
          <div className="action-icon">📦</div>
          <h3>Manage Orders</h3>
          <p>View and manage incoming orders</p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboard;

