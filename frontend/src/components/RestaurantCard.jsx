import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="restaurant-card">
      <Link to={`/restaurant/${restaurant._id}`}>
        <div className="restaurant-image">
          <img 
            src={restaurant.images[0] || '/default-restaurant.jpg'} 
            alt={restaurant.name}
          />
        </div>
        <div className="restaurant-info">
          <h3>{restaurant.name}</h3>
          <div className="cuisine">{restaurant.cuisine.join(', ')}</div>
          <div className="restaurant-details">
            <span className="rating">⭐ {restaurant.rating}</span>
            <span>•</span>
            <span>{restaurant.deliveryTime.min}-{restaurant.deliveryTime.max} mins</span>
            <span>•</span>
            <span>₹{restaurant.deliveryCharge} delivery</span>
          </div>
          <div className="address">{restaurant.address.street}</div>
        </div>
      </Link>
    </div>
  );
};

export default RestaurantCard;