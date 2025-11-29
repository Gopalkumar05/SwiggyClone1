// utils/imageUtils.js
export const getImageUrl = (imagePath) => {
  if (!imagePath) return '/default-restaurant.jpg';
  
  // Agar complete URL hai
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Agar relative path hai (uploads/... format mein)
  if (imagePath.startsWith('/uploads/')) {
    return `http://localhost:5000${imagePath}`;
  }
  
  // Agar sirat filename hai
  if (imagePath.startsWith('restaurant-') || imagePath.includes('.')) {
    return `http://localhost:5000/uploads/restaurants/${imagePath}`;
  }
  
  return '/default-restaurant.jpg';
};