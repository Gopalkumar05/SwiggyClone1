import React from 'react';
import { useParams } from 'react-router-dom';
import RestaurantDetail from '../components/restaurant/RestaurantDetail';

const RestaurantPage = () => {
  const { id } = useParams();

  return <RestaurantDetail />;
};

export default RestaurantPage;