// // components/food/AddFood.js
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate, useLocation } from 'react-router-dom';
// import { useFood } from '../../Context/FoodContext';
// import { useRestaurant } from '../../Context/RestaurantContext';

// const AddFood = () => {
//   const { restaurantId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   const { createFood, updateFood, getFood, loading, error, clearError } = useFood();
//   const { getRestaurantById, currentRestaurant } = useRestaurant();

//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     category: '',
//     price: '',
//     discountPrice: '',
//     ingredients: [],
//     isVeg: true,
//     isAvailable: true,
//     preparationTime: 20,
//     spiceLevel: 1,
//     tags: [],
//     nutrition: {
//       calories: '',
//       protein: '',
//       carbs: '',
//       fat: ''
//     },
//     addons: []
//   });

//   const [ingredientInput, setIngredientInput] = useState('');
//   const [tagInput, setTagInput] = useState('');
//   const [images, setImages] = useState([]);
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [foodId, setFoodId] = useState(null);

//   useEffect(() => {
//     if (restaurantId) {
//       getRestaurantById(restaurantId);
//     }
    
//     // Check if we're in edit mode (from URL or location state)
//     const searchParams = new URLSearchParams(location.search);
//     const editFoodId = searchParams.get('edit') || location.state?.foodId;
    
//     if (editFoodId) {
//       setIsEditMode(true);
//       setFoodId(editFoodId);
//       loadFoodData(editFoodId);
//     }
    
//     clearError();
//   }, [restaurantId, location]);

//   const loadFoodData = async (id) => {
//     try {
//       const food = await getFood(id);
//       if (food) {
//         setFormData({
//           name: food.name || '',
//           description: food.description || '',
//           category: food.category || '',
//           price: food.price || '',
//           discountPrice: food.discountPrice || '',
//           ingredients: food.ingredients || [],
//           isVeg: food.isVeg !== undefined ? food.isVeg : true,
//           isAvailable: food.isAvailable !== undefined ? food.isAvailable : true,
//           preparationTime: food.preparationTime || 20,
//           spiceLevel: food.spiceLevel || 1,
//           tags: food.tags || [],
//           nutrition: food.nutrition || {
//             calories: '',
//             protein: '',
//             carbs: '',
//             fat: ''
//           },
//           addons: food.addons || []
//         });
//       }
//     } catch (error) {
//       console.error('Error loading food data:', error);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleNutritionChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       nutrition: {
//         ...prev.nutrition,
//         [name]: value
//       }
//     }));
//   };

//   const addIngredient = () => {
//     if (ingredientInput.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         ingredients: [...prev.ingredients, ingredientInput.trim()]
//       }));
//       setIngredientInput('');
//     }
//   };

//   const removeIngredient = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       ingredients: prev.ingredients.filter((_, i) => i !== index)
//     }));
//   };

//   const addTag = () => {
//     if (tagInput.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         tags: [...prev.tags, tagInput.trim()]
//       }));
//       setTagInput('');
//     }
//   };

//   const removeTag = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       tags: prev.tags.filter((_, i) => i !== index)
//     }));
//   };

//   const handleImageChange = (e) => {
//     setImages(Array.from(e.target.files));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     clearError();

//     try {
//       const submitData = new FormData();
      
//       // Append basic fields
//       Object.keys(formData).forEach(key => {
//         if (key === 'nutrition' || key === 'addons') {
//           submitData.append(key, JSON.stringify(formData[key]));
//         } else if (Array.isArray(formData[key])) {
//           formData[key].forEach(item => {
//             submitData.append(`${key}[]`, item);
//           });
//         } else {
//           submitData.append(key, formData[key]);
//         }
//       });

//       // Append images
//       images.forEach(image => {
//         submitData.append('images', image);
//       });

//       if (isEditMode && foodId) {
//         // Update existing food
//         await updateFood(foodId, submitData);
//         alert('Food item updated successfully!');
//       } else {
//         // Create new food
//         await createFood(restaurantId, submitData);
//         alert('Food item created successfully!');
//       }
      
//       // Redirect to restaurant page
//       navigate(`/restaurant/${restaurantId}`);
//     } catch (error) {
//       console.error('Error saving food:', error);
//       alert(error.response?.data?.message || 'Failed to save food item');
//     }
//   };

//   if (loading && !isEditMode) {
//     return (
//       <div className="loading-container">
//         <div className="loading">Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="add-food-container">
//       <div className="add-food-header">
//         <h1>{isEditMode ? 'Edit Food Item' : 'Add New Food Item'}</h1>
//         <p>
//           {isEditMode 
//             ? 'Update your food item details' 
//             : `Add a new food item to ${currentRestaurant?.name}`}
//         </p>
        
//         {/* Navigation Breadcrumb */}
//         <div className="breadcrumb">
//           <button 
//             onClick={() => navigate('/restaurants')}
//             className="breadcrumb-link"
//           >
//             Restaurants
//           </button>
//           <span> / </span>
//           <button 
//             onClick={() => navigate(`/restaurant/${restaurantId}`)}
//             className="breadcrumb-link"
//           >
//             {currentRestaurant?.name}
//           </button>
//           <span> / </span>
//           <span>{isEditMode ? 'Edit Food' : 'Add Food'}</span>
//         </div>
//       </div>

//       {error && (
//         <div className="error-message alert alert-danger">
//           {error}
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="food-form">
//         {/* Basic Information Section */}
//         <div className="form-section">
//           <h3>Basic Information</h3>
          
//           <div className="form-group">
//             <label htmlFor="name">Food Name *</label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleInputChange}
//               required
//               placeholder="Enter food name"
//               className="form-control"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="description">Description *</label>
//             <textarea
//               id="description"
//               name="description"
//               value={formData.description}
//               onChange={handleInputChange}
//               required
//               placeholder="Enter food description"
//               rows="3"
//               className="form-control"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="category">Category *</label>
//             <input
//               type="text"
//               id="category"
//               name="category"
//               value={formData.category}
//               onChange={handleInputChange}
//               required
//               placeholder="e.g., Appetizers, Main Course, Desserts"
//               className="form-control"
//             />
//           </div>
//         </div>

//         {/* Pricing & Details Section */}
//         <div className="form-section">
//           <h3>Pricing & Details</h3>
          
//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="price">Price (₹) *</label>
//               <input
//                 type="number"
//                 id="price"
//                 name="price"
//                 value={formData.price}
//                 onChange={handleInputChange}
//                 required
//                 min="0"
//                 step="0.01"
//                 placeholder="0.00"
//                 className="form-control"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="discountPrice">Discount Price (₹)</label>
//               <input
//                 type="number"
//                 id="discountPrice"
//                 name="discountPrice"
//                 value={formData.discountPrice}
//                 onChange={handleInputChange}
//                 min="0"
//                 step="0.01"
//                 placeholder="0.00"
//                 className="form-control"
//               />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="preparationTime">Preparation Time (minutes) *</label>
//               <input
//                 type="number"
//                 id="preparationTime"
//                 name="preparationTime"
//                 value={formData.preparationTime}
//                 onChange={handleInputChange}
//                 required
//                 min="5"
//                 max="120"
//                 className="form-control"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="spiceLevel">Spice Level</label>
//               <select
//                 id="spiceLevel"
//                 name="spiceLevel"
//                 value={formData.spiceLevel}
//                 onChange={handleInputChange}
//                 className="form-control"
//               >
//                 <option value={0}>Mild</option>
//                 <option value={1}>Medium</option>
//                 <option value={2}>Spicy</option>
//                 <option value={3}>Very Spicy</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Ingredients & Tags Section */}
//         <div className="form-section">
//           <h3>Ingredients & Tags</h3>
          
//           <div className="form-group">
//             <label>Ingredients</label>
//             <div className="input-with-button">
//               <input
//                 type="text"
//                 value={ingredientInput}
//                 onChange={(e) => setIngredientInput(e.target.value)}
//                 placeholder="Add ingredient"
//                 onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIngredient())}
//                 className="form-control"
//               />
//               <button type="button" onClick={addIngredient} className="btn btn-secondary">
//                 Add
//               </button>
//             </div>
//             <div className="chips-container">
//               {formData.ingredients.map((ingredient, index) => (
//                 <div key={index} className="chip">
//                   {ingredient}
//                   <button 
//                     type="button" 
//                     onClick={() => removeIngredient(index)}
//                     className="chip-remove"
//                   >
//                     ×
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Tags</label>
//             <div className="input-with-button">
//               <input
//                 type="text"
//                 value={tagInput}
//                 onChange={(e) => setTagInput(e.target.value)}
//                 placeholder="Add tag (e.g., gluten-free, keto)"
//                 onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
//                 className="form-control"
//               />
//               <button type="button" onClick={addTag} className="btn btn-secondary">
//                 Add
//               </button>
//             </div>
//             <div className="chips-container">
//               {formData.tags.map((tag, index) => (
//                 <div key={index} className="chip">
//                   {tag}
//                   <button 
//                     type="button" 
//                     onClick={() => removeTag(index)}
//                     className="chip-remove"
//                   >
//                     ×
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Nutrition Information Section */}
//         <div className="form-section">
//           <h3>Nutrition Information</h3>
          
//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="calories">Calories</label>
//               <input
//                 type="number"
//                 id="calories"
//                 name="calories"
//                 value={formData.nutrition.calories}
//                 onChange={handleNutritionChange}
//                 min="0"
//                 placeholder="Calories"
//                 className="form-control"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="protein">Protein (g)</label>
//               <input
//                 type="number"
//                 id="protein"
//                 name="protein"
//                 value={formData.nutrition.protein}
//                 onChange={handleNutritionChange}
//                 min="0"
//                 step="0.1"
//                 placeholder="Protein"
//                 className="form-control"
//               />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="carbs">Carbs (g)</label>
//               <input
//                 type="number"
//                 id="carbs"
//                 name="carbs"
//                 value={formData.nutrition.carbs}
//                 onChange={handleNutritionChange}
//                 min="0"
//                 step="0.1"
//                 placeholder="Carbs"
//                 className="form-control"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="fat">Fat (g)</label>
//               <input
//                 type="number"
//                 id="fat"
//                 name="fat"
//                 value={formData.nutrition.fat}
//                 onChange={handleNutritionChange}
//                 min="0"
//                 step="0.1"
//                 placeholder="Fat"
//                 className="form-control"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Images Section */}
//         <div className="form-section">
//           <h3>Food Images</h3>
          
//           <div className="form-group">
//             <label htmlFor="images">Food Images {!isEditMode && '*'}</label>
//             <input
//               type="file"
//               id="images"
//               multiple
//               accept="image/*"
//               onChange={handleImageChange}
//               required={!isEditMode}
//               className="form-control"
//             />
//             <small>Select one or more images of your food item</small>
//           </div>
//         </div>

//         {/* Food Type & Availability */}
//         <div className="form-section">
//           <div className="form-row">
//             <div className="form-group checkbox-group">
//               <input
//                 type="checkbox"
//                 id="isVeg"
//                 name="isVeg"
//                 checked={formData.isVeg}
//                 onChange={handleInputChange}
//                 className="checkbox"
//               />
//               <label htmlFor="isVeg" className="checkbox-label">
//                 Vegetarian
//               </label>
//             </div>

//             <div className="form-group checkbox-group">
//               <input
//                 type="checkbox"
//                 id="isAvailable"
//                 name="isAvailable"
//                 checked={formData.isAvailable}
//                 onChange={handleInputChange}
//                 className="checkbox"
//               />
//               <label htmlFor="isAvailable" className="checkbox-label">
//                 Available for order
//               </label>
//             </div>
//           </div>
//         </div>

//         {/* Form Actions */}
//         <div className="form-actions">
//           <button 
//             type="button" 
//             className="btn btn-secondary"
//             onClick={() => navigate(`/restaurant/${restaurantId}`)}
//             disabled={loading}
//           >
//             Cancel
//           </button>
//           <button 
//             type="submit" 
//             className="btn btn-primary"
//             disabled={loading}
//           >
//             {loading 
//               ? (isEditMode ? 'Updating...' : 'Creating...') 
//               : (isEditMode ? 'Update Food Item' : 'Create Food Item')
//             }
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddFood;
// components/food/AddFood.js


// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { useFood } from '../../Context/FoodContext';
// import { useRestaurant } from '../../Context/RestaurantContext';
// import { useAuth } from '../../Context/AuthContext';
// import toast from 'react-hot-toast';

// const AddFood = () => {
//   const { restaurantId, foodId } = useParams();
//   const navigate = useNavigate();
//   const { createFood, updateFood, getFood, loading: foodLoading, error } = useFood();
//   const { userRestaurants, getUserRestaurants, loading: restaurantLoading } = useRestaurant();
//   const { user } = useAuth();

//   const [selectedRestaurantId, setSelectedRestaurantId] = useState(restaurantId || '');
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     category: '',
//     preparationTime: '',
//     isAvailable: true,
//     isVegetarian: false,
//     isVegan: false,
//     isGlutenFree: false,
//     ingredients: [],
//     allergens: [],
//     tags: [],
//     addons: [],
//     nutrition: {
//       calories: '',
//       protein: '',
//       carbs: '',
//       fat: ''
//     },
//     images: []
//   });

//   const [newIngredient, setNewIngredient] = useState('');
//   const [newAllergen, setNewAllergen] = useState('');
//   const [newTag, setNewTag] = useState('');
//   const [imageFiles, setImageFiles] = useState([]);
//   const [imagePreviews, setImagePreviews] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const categories = [
//     'Appetizers',
//     'Main Course',
//     'Desserts',
//     'Beverages',
//     'Salads',
//     'Soups',
//     'Sandwiches',
//     'Pizza',
//     'Pasta',
//     'Rice Dishes',
//     'Seafood',
//     'Vegetarian',
//     'Vegan',
//     'Kids Menu'
//   ];

//   // Initialize user restaurants
//   useEffect(() => {
//     const initializeRestaurants = async () => {
//       if (user) {
//         try {
//           await getUserRestaurants();
//         } catch (error) {
//           console.error('Failed to load restaurants:', error);
//           toast.error('Failed to load your restaurants');
//         }
//       }
//     };
    
//     initializeRestaurants();
//   }, [user, getUserRestaurants]);

//   // Load food data if editing
//   useEffect(() => {
//     const loadFoodData = async () => {
//       if (foodId) {
//         setIsLoading(true);
//         try {
//           const foodData = await getFood(foodId);
//           if (foodData) {
//             setFormData({
//               name: foodData.name || '',
//               description: foodData.description || '',
//               price: foodData.price || '',
//               category: foodData.category || '',
//               preparationTime: foodData.preparationTime || '',
//               isAvailable: foodData.isAvailable !== false,
//               isVegetarian: foodData.isVegetarian || false,
//               isVegan: foodData.isVegan || false,
//               isGlutenFree: foodData.isGlutenFree || false,
//               ingredients: foodData.ingredients || [],
//               allergens: foodData.allergens || [],
//               tags: foodData.tags || [],
//               addons: foodData.addons || [],
//               nutrition: foodData.nutrition || {
//                 calories: '',
//                 protein: '',
//                 carbs: '',
//                 fat: ''
//               },
//               images: foodData.images || []
//             });
//             setImagePreviews(foodData.images || []);
//           }
//         } catch (error) {
//           console.error('Failed to load food data:', error);
//           toast.error('Failed to load food data');
//         } finally {
//           setIsLoading(false);
//         }
//       }
//     };

//     loadFoodData();
//   }, [foodId, getFood]);

//   // Set selected restaurant when restaurants are loaded
//   useEffect(() => {
//     if (restaurantId && userRestaurants && userRestaurants.length > 0) {
//       const restaurantExists = userRestaurants.find(r => r._id === restaurantId);
//       if (restaurantExists) {
//         setSelectedRestaurantId(restaurantId);
//       }
//     } else if (userRestaurants && userRestaurants.length === 1 && !restaurantId) {
//       // Auto-select if user has only one restaurant
//       setSelectedRestaurantId(userRestaurants[0]._id);
//     }
//   }, [restaurantId, userRestaurants]);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleNutritionChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       nutrition: {
//         ...prev.nutrition,
//         [name]: value
//       }
//     }));
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files);
    
//     // Validate file types and sizes
//     const validFiles = files.filter(file => {
//       if (!file.type.startsWith('image/')) {
//         toast.error(`File ${file.name} is not an image`);
//         return false;
//       }
//       if (file.size > 5 * 1024 * 1024) { // 5MB limit
//         toast.error(`File ${file.name} is too large (max 5MB)`);
//         return false;
//       }
//       return true;
//     });

//     setImageFiles(prev => [...prev, ...validFiles]);

//     // Create previews for valid files
//     const newPreviews = validFiles.map(file => URL.createObjectURL(file));
//     setImagePreviews(prev => [...prev, ...newPreviews]);
//   };

//   const removeImage = (index) => {
//     setImagePreviews(prev => {
//       const newPreviews = [...prev];
//       URL.revokeObjectURL(newPreviews[index]); // Clean up memory
//       return newPreviews.filter((_, i) => i !== index);
//     });
//     setImageFiles(prev => prev.filter((_, i) => i !== index));
//   };

//   const addIngredient = () => {
//     if (newIngredient.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         ingredients: [...prev.ingredients, newIngredient.trim()]
//       }));
//       setNewIngredient('');
//     }
//   };

//   const removeIngredient = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       ingredients: prev.ingredients.filter((_, i) => i !== index)
//     }));
//   };

//   const addAllergen = () => {
//     if (newAllergen.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         allergens: [...prev.allergens, newAllergen.trim()]
//       }));
//       setNewAllergen('');
//     }
//   };

//   const removeAllergen = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       allergens: prev.allergens.filter((_, i) => i !== index)
//     }));
//   };

//   const addTag = () => {
//     if (newTag.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         tags: [...prev.tags, newTag.trim()]
//       }));
//       setNewTag('');
//     }
//   };

//   const removeTag = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       tags: prev.tags.filter((_, i) => i !== index)
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!selectedRestaurantId) {
//       toast.error('Please select a restaurant');
//       return;
//     }

//     // Basic validation
//     if (!formData.name.trim()) {
//       toast.error('Food name is required');
//       return;
//     }

//     if (!formData.price || parseFloat(formData.price) <= 0) {
//       toast.error('Valid price is required');
//       return;
//     }

//     if (!formData.category) {
//       toast.error('Category is required');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const submitData = {
//         ...formData,
//         price: parseFloat(formData.price),
//         preparationTime: parseInt(formData.preparationTime) || 0,
//         images: imageFiles,
//         nutrition: {
//           calories: formData.nutrition.calories ? parseInt(formData.nutrition.calories) : 0,
//           protein: formData.nutrition.protein ? parseFloat(formData.nutrition.protein) : 0,
//           carbs: formData.nutrition.carbs ? parseFloat(formData.nutrition.carbs) : 0,
//           fat: formData.nutrition.fat ? parseFloat(formData.nutrition.fat) : 0
//         }
//       };

//       if (foodId) {
//         await updateFood(foodId, submitData);
//         toast.success('Food item updated successfully!');
//       } else {
//         await createFood(selectedRestaurantId, submitData);
//         toast.success('Food item created successfully!');
//       }

//       // Navigate back to the restaurant page
//       navigate(`/restaurant/${selectedRestaurantId}`);
//     } catch (error) {
//       console.error('Error saving food item:', error);
//       toast.error(error.message || 'Failed to save food item');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Show loading state
//   if (isLoading && foodId) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading food data...</p>
//         </div>
//       </div>
//     );
//   }

//   // Show loading state while restaurants are loading
//   if (restaurantLoading && !restaurantId) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your restaurants...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="bg-white rounded-lg shadow-sm p-6">
//           <div className="mb-6">
//             <h1 className="text-3xl font-bold text-gray-900">
//               {foodId ? 'Edit Food Item' : 'Add New Food Item'}
//             </h1>
//             <p className="text-gray-600 mt-2">
//               {foodId ? 'Update your food item details' : 'Create a new food item for your restaurant'}
//             </p>
//           </div>

//           {error && (
//             <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
//               <p className="text-red-800">{error}</p>
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Restaurant Selection - Only show if no specific restaurant in URL or user has multiple restaurants */}
//             {(!restaurantId || (userRestaurants && userRestaurants.length > 1)) && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Select Restaurant *
//                 </label>
//                 <select
//                   value={selectedRestaurantId}
//                   onChange={(e) => setSelectedRestaurantId(e.target.value)}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   disabled={!!restaurantId && userRestaurants?.length === 1}
//                 >
//                   <option value="">Choose a restaurant</option>
//                   {userRestaurants && userRestaurants.length > 0 ? (
//                     userRestaurants.map(restaurant => (
//                       <option key={restaurant._id} value={restaurant._id}>
//                         {restaurant.name} - {restaurant.cuisine}
//                       </option>
//                     ))
//                   ) : (
//                     <option value="" disabled>No restaurants available</option>
//                   )}
//                 </select>
//                 {userRestaurants && userRestaurants.length === 0 && (
//                   <p className="text-red-600 text-sm mt-1">
//                     You need to create a restaurant first.{' '}
//                     <button
//                       type="button"
//                       onClick={() => navigate('/add-restaurant')}
//                       className="text-blue-600 hover:text-blue-800 underline"
//                     >
//                       Create Restaurant
//                     </button>
//                   </p>
//                 )}
//               </div>
//             )}

//             {/* Basic Information */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                   Food Name *
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="e.g., Margherita Pizza"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
//                   Price (₹) *
//                 </label>
//                 <input
//                   type="number"
//                   id="price"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleInputChange}
//                   step="0.01"
//                   min="0"
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="0.00"
//                 />
//               </div>
//             </div>

//             <div>
//               <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
//                 Description *
//               </label>
//               <textarea
//                 id="description"
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 rows={3}
//                 className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 required
//                 placeholder="Describe your food item..."
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
//                   Category *
//                 </label>
//                 <select
//                   id="category"
//                   name="category"
//                   value={formData.category}
//                   onChange={handleInputChange}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                 >
//                   <option value="">Select a category</option>
//                   {categories.map(category => (
//                     <option key={category} value={category}>
//                       {category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="preparationTime" className="block text-sm font-medium text-gray-700 mb-2">
//                   Preparation Time (minutes) *
//                 </label>
//                 <input
//                   type="number"
//                   id="preparationTime"
//                   name="preparationTime"
//                   value={formData.preparationTime}
//                   onChange={handleInputChange}
//                   min="1"
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="e.g., 15"
//                 />
//               </div>
//             </div>

//             {/* Dietary Information */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Dietary Information</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isVegetarian"
//                     checked={formData.isVegetarian}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Vegetarian</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isVegan"
//                     checked={formData.isVegan}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Vegan</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isGlutenFree"
//                     checked={formData.isGlutenFree}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Gluten Free</span>
//                 </label>
//               </div>
//             </div>

//             {/* Ingredients */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Ingredients</h3>
//               <div className="flex gap-2 mb-3">
//                 <input
//                   type="text"
//                   value={newIngredient}
//                   onChange={(e) => setNewIngredient(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIngredient())}
//                   placeholder="Add ingredient"
//                   className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <button
//                   type="button"
//                   onClick={addIngredient}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   Add
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {formData.ingredients.map((ingredient, index) => (
//                   <span
//                     key={index}
//                     className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
//                   >
//                     {ingredient}
//                     <button
//                       type="button"
//                       onClick={() => removeIngredient(index)}
//                       className="ml-2 text-blue-600 hover:text-blue-800 text-lg leading-none"
//                     >
//                       ×
//                     </button>
//                   </span>
//                 ))}
//                 {formData.ingredients.length === 0 && (
//                   <p className="text-gray-500 text-sm">No ingredients added yet</p>
//                 )}
//               </div>
//             </div>

//             {/* Allergens */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Allergens</h3>
//               <div className="flex gap-2 mb-3">
//                 <input
//                   type="text"
//                   value={newAllergen}
//                   onChange={(e) => setNewAllergen(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAllergen())}
//                   placeholder="Add allergen (e.g., nuts, dairy)"
//                   className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <button
//                   type="button"
//                   onClick={addAllergen}
//                   className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
//                 >
//                   Add
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {formData.allergens.map((allergen, index) => (
//                   <span
//                     key={index}
//                     className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800"
//                   >
//                     {allergen}
//                     <button
//                       type="button"
//                       onClick={() => removeAllergen(index)}
//                       className="ml-2 text-red-600 hover:text-red-800 text-lg leading-none"
//                     >
//                       ×
//                     </button>
//                   </span>
//                 ))}
//                 {formData.allergens.length === 0 && (
//                   <p className="text-gray-500 text-sm">No allergens specified</p>
//                 )}
//               </div>
//             </div>

//             {/* Nutrition Information */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Nutrition Information (per serving)</h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
//                     Calories
//                   </label>
//                   <input
//                     type="number"
//                     id="calories"
//                     name="calories"
//                     value={formData.nutrition.calories}
//                     onChange={handleNutritionChange}
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-2">
//                     Protein (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="protein"
//                     name="protein"
//                     value={formData.nutrition.protein}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-2">
//                     Carbs (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="carbs"
//                     name="carbs"
//                     value={formData.nutrition.carbs}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="fat" className="block text-sm font-medium text-gray-700 mb-2">
//                     Fat (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="fat"
//                     name="fat"
//                     value={formData.nutrition.fat}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Images */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Images</h3>
//               <div className="flex flex-wrap gap-4 mb-4">
//                 {imagePreviews.map((preview, index) => (
//                   <div key={index} className="relative">
//                     <img
//                       src={preview}
//                       alt={`Preview ${index + 1}`}
//                       className="w-24 h-24 object-cover rounded-lg border"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removeImage(index)}
//                       className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
//                     >
//                       ×
//                     </button>
//                   </div>
//                 ))}
//                 {imagePreviews.length === 0 && (
//                   <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
//                     No images
//                   </div>
//                 )}
//               </div>
//               <input
//                 type="file"
//                 multiple
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
//               />
//               <p className="text-gray-500 text-sm mt-2">Upload up to 5 images (max 5MB each)</p>
//             </div>

//             {/* Availability */}
//             <div className="border-t border-gray-200 pt-6">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   name="isAvailable"
//                   checked={formData.isAvailable}
//                   onChange={handleInputChange}
//                   className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                 />
//                 <span className="ml-2 text-sm text-gray-700">Available for ordering</span>
//               </label>
//             </div>

//             {/* Submit Buttons */}
//             <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={() => navigate(-1)}
//                 className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={isLoading || foodLoading || !selectedRestaurantId}
//                 className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                     {foodId ? 'Updating...' : 'Creating...'}
//                   </>
//                 ) : (
//                   foodId ? 'Update Food Item' : 'Create Food Item'
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddFood;

// // components/food/AddFood.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { useFood } from '../../Context/FoodContext';
// import { useRestaurant } from '../../Context/RestaurantContext';
// import { useAuth } from '../../Context/AuthContext';
// import toast from 'react-hot-toast';

// const AddFood = () => {
//   const { restaurantId, foodId } = useParams();
//   const navigate = useNavigate();
//   const { createFood, updateFood, getFood, loading: foodLoading, error } = useFood();
//   const { userRestaurants, loadUserRestaurants, loading: restaurantLoading } = useRestaurant();
//   const { user } = useAuth();

//   const [selectedRestaurantId, setSelectedRestaurantId] = useState(restaurantId || '');
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     category: '',
//     preparationTime: '',
//     isAvailable: true,
//     isVegetarian: false,
//     isVegan: false,
//     isGlutenFree: false,
//     ingredients: [],
//     allergens: [],
//     tags: [],
//     addons: [],
//     nutrition: {
//       calories: '',
//       protein: '',
//       carbs: '',
//       fat: ''
//     },
//     images: []
//   });

//   const [newIngredient, setNewIngredient] = useState('');
//   const [newAllergen, setNewAllergen] = useState('');
//   const [newTag, setNewTag] = useState('');
//   const [imageFiles, setImageFiles] = useState([]);
//   const [imagePreviews, setImagePreviews] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const categories = [
//     'Appetizers',
//     'Main Course',
//     'Desserts',
//     'Beverages',
//     'Salads',
//     'Soups',
//     'Sandwiches',
//     'Pizza',
//     'Pasta',
//     'Rice Dishes',
//     'Seafood',
//     'Vegetarian',
//     'Vegan',
//     'Kids Menu'
//   ];

//   // Initialize user restaurants - FIXED: using loadUserRestaurants
//   useEffect(() => {
//     const initializeRestaurants = async () => {
//       if (user) {
//         try {
//           await loadUserRestaurants(); // CORRECT FUNCTION NAME
//         } catch (error) {
//           console.error('Failed to load restaurants:', error);
//           toast.error('Failed to load your restaurants');
//         }
//       }
//     };
    
//     initializeRestaurants();
//   }, [user, loadUserRestaurants]); // CORRECT DEPENDENCY

//   // Load food data if editing
//   useEffect(() => {
//     const loadFoodData = async () => {
//       if (foodId) {
//         setIsLoading(true);
//         try {
//           const foodData = await getFood(foodId);
//           if (foodData) {
//             setFormData({
//               name: foodData.name || '',
//               description: foodData.description || '',
//               price: foodData.price || '',
//               category: foodData.category || '',
//               preparationTime: foodData.preparationTime || '',
//               isAvailable: foodData.isAvailable !== false,
//               isVegetarian: foodData.isVegetarian || false,
//               isVegan: foodData.isVegan || false,
//               isGlutenFree: foodData.isGlutenFree || false,
//               ingredients: foodData.ingredients || [],
//               allergens: foodData.allergens || [],
//               tags: foodData.tags || [],
//               addons: foodData.addons || [],
//               nutrition: foodData.nutrition || {
//                 calories: '',
//                 protein: '',
//                 carbs: '',
//                 fat: ''
//               },
//               images: foodData.images || []
//             });
//             setImagePreviews(foodData.images || []);
//           }
//         } catch (error) {
//           console.error('Failed to load food data:', error);
//           toast.error('Failed to load food data');
//         } finally {
//           setIsLoading(false);
//         }
//       }
//     };

//     loadFoodData();
//   }, [foodId, getFood]);

//   // Set selected restaurant when restaurants are loaded
//   useEffect(() => {
//     if (restaurantId && userRestaurants && userRestaurants.length > 0) {
//       const restaurantExists = userRestaurants.find(r => r._id === restaurantId);
//       if (restaurantExists) {
//         setSelectedRestaurantId(restaurantId);
//       } else {
//         toast.error('Restaurant not found in your restaurants list');
//         navigate('/my-restaurants');
//       }
//     } else if (userRestaurants && userRestaurants.length === 1 && !restaurantId) {
//       // Auto-select if user has only one restaurant
//       setSelectedRestaurantId(userRestaurants[0]._id);
//     }
//   }, [restaurantId, userRestaurants, navigate]);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleNutritionChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       nutrition: {
//         ...prev.nutrition,
//         [name]: value
//       }
//     }));
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files);
    
//     // Validate file types and sizes
//     const validFiles = files.filter(file => {
//       if (!file.type.startsWith('image/')) {
//         toast.error(`File ${file.name} is not an image`);
//         return false;
//       }
//       if (file.size > 5 * 1024 * 1024) { // 5MB limit
//         toast.error(`File ${file.name} is too large (max 5MB)`);
//         return false;
//       }
//       return true;
//     });

//     setImageFiles(prev => [...prev, ...validFiles]);

//     // Create previews for valid files
//     const newPreviews = validFiles.map(file => URL.createObjectURL(file));
//     setImagePreviews(prev => [...prev, ...newPreviews]);
//   };

//   const removeImage = (index) => {
//     setImagePreviews(prev => {
//       const newPreviews = [...prev];
//       URL.revokeObjectURL(newPreviews[index]); // Clean up memory
//       return newPreviews.filter((_, i) => i !== index);
//     });
//     setImageFiles(prev => prev.filter((_, i) => i !== index));
//   };

//   const addIngredient = () => {
//     if (newIngredient.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         ingredients: [...prev.ingredients, newIngredient.trim()]
//       }));
//       setNewIngredient('');
//     }
//   };

//   const removeIngredient = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       ingredients: prev.ingredients.filter((_, i) => i !== index)
//     }));
//   };

//   const addAllergen = () => {
//     if (newAllergen.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         allergens: [...prev.allergens, newAllergen.trim()]
//       }));
//       setNewAllergen('');
//     }
//   };

//   const removeAllergen = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       allergens: prev.allergens.filter((_, i) => i !== index)
//     }));
//   };

//   const addTag = () => {
//     if (newTag.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         tags: [...prev.tags, newTag.trim()]
//       }));
//       setNewTag('');
//     }
//   };

//   const removeTag = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       tags: prev.tags.filter((_, i) => i !== index)
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Use the restaurantId from URL if available, otherwise from selection
//     const targetRestaurantId = restaurantId || selectedRestaurantId;
    
//     if (!targetRestaurantId || targetRestaurantId === 'undefined') {
//       toast.error('Please select a restaurant');
//       return;
//     }

//     // Basic validation
//     if (!formData.name.trim()) {
//       toast.error('Food name is required');
//       return;
//     }

//     if (!formData.price || parseFloat(formData.price) <= 0) {
//       toast.error('Valid price is required');
//       return;
//     }

//     if (!formData.category) {
//       toast.error('Category is required');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const submitData = {
//         ...formData,
//         price: parseFloat(formData.price),
//         preparationTime: parseInt(formData.preparationTime) || 0,
//         images: imageFiles,
//         nutrition: {
//           calories: formData.nutrition.calories ? parseInt(formData.nutrition.calories) : 0,
//           protein: formData.nutrition.protein ? parseFloat(formData.nutrition.protein) : 0,
//           carbs: formData.nutrition.carbs ? parseFloat(formData.nutrition.carbs) : 0,
//           fat: formData.nutrition.fat ? parseFloat(formData.nutrition.fat) : 0
//         }
//       };

//       if (foodId) {
//         await updateFood(foodId, submitData);
//         toast.success('Food item updated successfully!');
//       } else {
//         await createFood(targetRestaurantId, submitData);
//         toast.success('Food item created successfully!');
//       }

//       // Navigate back to the restaurant page
//       navigate(`/restaurant/${targetRestaurantId}`);
//     } catch (error) {
//       console.error('Error saving food item:', error);
//       toast.error(error.message || 'Failed to save food item');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Show loading state
//   if (isLoading && foodId) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading food data...</p>
//         </div>
//       </div>
//     );
//   }

//   // Show loading state while restaurants are loading
//   if (restaurantLoading && !restaurantId) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your restaurants...</p>
//         </div>
//       </div>
//     );
//   }

//   // If no restaurants and not loading, show create restaurant prompt
//   if (!restaurantLoading && userRestaurants && userRestaurants.length === 0 && !restaurantId) {
//     return (
//       <div className="min-h-screen bg-gray-50 py-8">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="bg-white rounded-lg shadow-sm p-8 text-center">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">No Restaurants Found</h2>
//             <p className="text-gray-600 mb-6">
//               You need to create a restaurant before adding food items.
//             </p>
//             <button
//               onClick={() => navigate('/add-restaurant')}
//               className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
//             >
//               Create Your First Restaurant
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="bg-white rounded-lg shadow-sm p-6">
//           <div className="mb-6">
//             <h1 className="text-3xl font-bold text-gray-900">
//               {foodId ? 'Edit Food Item' : 'Add New Food Item'}
//             </h1>
//             <p className="text-gray-600 mt-2">
//               {foodId ? 'Update your food item details' : 'Create a new food item for your restaurant'}
//             </p>
//           </div>

//           {error && (
//             <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
//               <p className="text-red-800">{error}</p>
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Restaurant Selection - Only show if no specific restaurant in URL or user has multiple restaurants */}
//             {(!restaurantId || (userRestaurants && userRestaurants.length > 1)) && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Select Restaurant *
//                 </label>
//                 <select
//                   value={selectedRestaurantId}
//                   onChange={(e) => setSelectedRestaurantId(e.target.value)}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   disabled={!!restaurantId && userRestaurants?.length === 1}
//                 >
//                   <option value="">Choose a restaurant</option>
//                   {userRestaurants && userRestaurants.length > 0 ? (
//                     userRestaurants.map(restaurant => (
//                       <option key={restaurant._id} value={restaurant._id}>
//                         {restaurant.name} - {restaurant.cuisine}
//                       </option>
//                     ))
//                   ) : (
//                     <option value="" disabled>No restaurants available</option>
//                   )}
//                 </select>
//               </div>
//             )}

//             {/* Basic Information */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                   Food Name *
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="e.g., Margherita Pizza"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
//                   Price (₹) *
//                 </label>
//                 <input
//                   type="number"
//                   id="price"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleInputChange}
//                   step="0.01"
//                   min="0"
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="0.00"
//                 />
//               </div>
//             </div>

//             <div>
//               <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
//                 Description *
//               </label>
//               <textarea
//                 id="description"
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 rows={3}
//                 className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 required
//                 placeholder="Describe your food item..."
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
//                   Category *
//                 </label>
//                 <select
//                   id="category"
//                   name="category"
//                   value={formData.category}
//                   onChange={handleInputChange}
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                 >
//                   <option value="">Select a category</option>
//                   {categories.map(category => (
//                     <option key={category} value={category}>
//                       {category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="preparationTime" className="block text-sm font-medium text-gray-700 mb-2">
//                   Preparation Time (minutes) *
//                 </label>
//                 <input
//                   type="number"
//                   id="preparationTime"
//                   name="preparationTime"
//                   value={formData.preparationTime}
//                   onChange={handleInputChange}
//                   min="1"
//                   className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   required
//                   placeholder="e.g., 15"
//                 />
//               </div>
//             </div>

//             {/* Dietary Information */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Dietary Information</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isVegetarian"
//                     checked={formData.isVegetarian}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Vegetarian</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isVegan"
//                     checked={formData.isVegan}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Vegan</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input
//                     type="checkbox"
//                     name="isGlutenFree"
//                     checked={formData.isGlutenFree}
//                     onChange={handleInputChange}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Gluten Free</span>
//                 </label>
//               </div>
//             </div>

//             {/* Ingredients */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Ingredients</h3>
//               <div className="flex gap-2 mb-3">
//                 <input
//                   type="text"
//                   value={newIngredient}
//                   onChange={(e) => setNewIngredient(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIngredient())}
//                   placeholder="Add ingredient"
//                   className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <button
//                   type="button"
//                   onClick={addIngredient}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   Add
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {formData.ingredients.map((ingredient, index) => (
//                   <span
//                     key={index}
//                     className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
//                   >
//                     {ingredient}
//                     <button
//                       type="button"
//                       onClick={() => removeIngredient(index)}
//                       className="ml-2 text-blue-600 hover:text-blue-800 text-lg leading-none"
//                     >
//                       ×
//                     </button>
//                   </span>
//                 ))}
//                 {formData.ingredients.length === 0 && (
//                   <p className="text-gray-500 text-sm">No ingredients added yet</p>
//                 )}
//               </div>
//             </div>

//             {/* Allergens */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Allergens</h3>
//               <div className="flex gap-2 mb-3">
//                 <input
//                   type="text"
//                   value={newAllergen}
//                   onChange={(e) => setNewAllergen(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAllergen())}
//                   placeholder="Add allergen (e.g., nuts, dairy)"
//                   className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <button
//                   type="button"
//                   onClick={addAllergen}
//                   className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
//                 >
//                   Add
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {formData.allergens.map((allergen, index) => (
//                   <span
//                     key={index}
//                     className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800"
//                   >
//                     {allergen}
//                     <button
//                       type="button"
//                       onClick={() => removeAllergen(index)}
//                       className="ml-2 text-red-600 hover:text-red-800 text-lg leading-none"
//                     >
//                       ×
//                     </button>
//                   </span>
//                 ))}
//                 {formData.allergens.length === 0 && (
//                   <p className="text-gray-500 text-sm">No allergens specified</p>
//                 )}
//               </div>
//             </div>

//             {/* Nutrition Information */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Nutrition Information (per serving)</h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
//                     Calories
//                   </label>
//                   <input
//                     type="number"
//                     id="calories"
//                     name="calories"
//                     value={formData.nutrition.calories}
//                     onChange={handleNutritionChange}
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-2">
//                     Protein (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="protein"
//                     name="protein"
//                     value={formData.nutrition.protein}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-2">
//                     Carbs (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="carbs"
//                     name="carbs"
//                     value={formData.nutrition.carbs}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="fat" className="block text-sm font-medium text-gray-700 mb-2">
//                     Fat (g)
//                   </label>
//                   <input
//                     type="number"
//                     id="fat"
//                     name="fat"
//                     value={formData.nutrition.fat}
//                     onChange={handleNutritionChange}
//                     step="0.1"
//                     className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="0.0"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Images */}
//             <div className="border-t border-gray-200 pt-6">
//               <h3 className="text-lg font-medium text-gray-900 mb-4">Images</h3>
//               <div className="flex flex-wrap gap-4 mb-4">
//                 {imagePreviews.map((preview, index) => (
//                   <div key={index} className="relative">
//                     <img
//                       src={preview}
//                       alt={`Preview ${index + 1}`}
//                       className="w-24 h-24 object-cover rounded-lg border"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removeImage(index)}
//                       className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
//                     >
//                       ×
//                     </button>
//                   </div>
//                 ))}
//                 {imagePreviews.length === 0 && (
//                   <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
//                     No images
//                   </div>
//                 )}
//               </div>
//               <input
//                 type="file"
//                 multiple
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
//               />
//               <p className="text-gray-500 text-sm mt-2">Upload up to 5 images (max 5MB each)</p>
//             </div>

//             {/* Availability */}
//             <div className="border-t border-gray-200 pt-6">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   name="isAvailable"
//                   checked={formData.isAvailable}
//                   onChange={handleInputChange}
//                   className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                 />
//                 <span className="ml-2 text-sm text-gray-700">Available for ordering</span>
//               </label>
//             </div>

//             {/* Submit Buttons */}
//             <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={() => navigate(-1)}
//                 className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={isLoading || foodLoading || !selectedRestaurantId}
//                 className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                     {foodId ? 'Updating...' : 'Creating...'}
//                   </>
//                 ) : (
//                   foodId ? 'Update Food Item' : 'Create Food Item'
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddFood;

// components/food/AddFood.js


import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useFood } from '../../Context/FoodContext';
import { useRestaurant } from '../../Context/RestaurantContext';
import { useAuth } from '../../Context/AuthContext';
import toast from 'react-hot-toast';

const AddFood = () => {
  const { restaurantId, foodId } = useParams();
  const navigate = useNavigate();
  const { createFood, updateFood, getFood, loading: foodLoading, error } = useFood();
  const { userRestaurants, loadUserRestaurants, loading: restaurantLoading } = useRestaurant();
  const { user } = useAuth();

  const [selectedRestaurantId, setSelectedRestaurantId] = useState(restaurantId || '');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    preparationTime: '',
    isAvailable: true,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    ingredients: [],
    allergens: [],
    tags: [],
    addons: [],
    nutrition: {
      calories: '',
      protein: '',
      carbs: '',
      fat: ''
    },
    images: []
  });

  const [newIngredient, setNewIngredient] = useState('');
  const [newAllergen, setNewAllergen] = useState('');
  const [newTag, setNewTag] = useState('');
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    'Appetizers',
    'Main Course',
    'Desserts',
    'Beverages',
    'Salads',
    'Soups',
    'Sandwiches',
    'Pizza',
    'Pasta',
    'Rice Dishes',
    'Seafood',
    'Vegetarian',
    'Vegan',
    'Kids Menu'
  ];

  // FIXED: Simplified restaurant loading - only load if we have a user
  useEffect(() => {
    if (user && (user.role === 'restaurant_owner' || user.role === 'admin')) {
      loadUserRestaurants();
    }
  }, [user]); // Remove loadUserRestaurants from dependencies

  // Load food data if editing
  useEffect(() => {
    const loadFoodData = async () => {
      if (foodId) {
        setIsLoading(true);
        try {
          const foodData = await getFood(foodId);
          if (foodData) {
            setFormData({
              name: foodData.name || '',
              description: foodData.description || '',
              price: foodData.price || '',
              category: foodData.category || '',
              preparationTime: foodData.preparationTime || '',
              isAvailable: foodData.isAvailable !== false,
              isVegetarian: foodData.isVegetarian || false,
              isVegan: foodData.isVegan || false,
              isGlutenFree: foodData.isGlutenFree || false,
              ingredients: foodData.ingredients || [],
              allergens: foodData.allergens || [],
              tags: foodData.tags || [],
              addons: foodData.addons || [],
              nutrition: foodData.nutrition || {
                calories: '',
                protein: '',
                carbs: '',
                fat: ''
              },
              images: foodData.images || []
            });
            setImagePreviews(foodData.images || []);
          }
        } catch (error) {
          console.error('Failed to load food data:', error);
          toast.error('Failed to load food data');
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadFoodData();
  }, [foodId, getFood]);

  // Set selected restaurant when restaurants are loaded
  useEffect(() => {
    if (restaurantId && userRestaurants && userRestaurants.length > 0) {
      const restaurantExists = userRestaurants.find(r => r._id === restaurantId);
      if (restaurantExists) {
        setSelectedRestaurantId(restaurantId);
      } else {
        toast.error('Restaurant not found in your restaurants list');
        navigate('/my-restaurants');
      }
    } else if (userRestaurants && userRestaurants.length === 1 && !restaurantId) {
      // Auto-select if user has only one restaurant
      setSelectedRestaurantId(userRestaurants[0]._id);
    }
  }, [restaurantId, userRestaurants, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNutritionChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        [name]: value
      }
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file types and sizes
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        toast.error(`File ${file.name} is not an image`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error(`File ${file.name} is too large (max 5MB)`);
        return false;
      }
      return true;
    });

    setImageFiles(prev => [...prev, ...validFiles]);

    // Create previews for valid files
    const newPreviews = validFiles.map(file => URL.createObjectURL(file));
    setImagePreviews(prev => [...prev, ...newPreviews]);
  };

  const removeImage = (index) => {
    setImagePreviews(prev => {
      const newPreviews = [...prev];
      URL.revokeObjectURL(newPreviews[index]); // Clean up memory
      return newPreviews.filter((_, i) => i !== index);
    });
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const addIngredient = () => {
    if (newIngredient.trim()) {
      setFormData(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, newIngredient.trim()]
      }));
      setNewIngredient('');
    }
  };

  const removeIngredient = (index) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index)
    }));
  };

  const addAllergen = () => {
    if (newAllergen.trim()) {
      setFormData(prev => ({
        ...prev,
        allergens: [...prev.allergens, newAllergen.trim()]
      }));
      setNewAllergen('');
    }
  };

  const removeAllergen = (index) => {
    setFormData(prev => ({
      ...prev,
      allergens: prev.allergens.filter((_, i) => i !== index)
    }));
  };

  const addTag = () => {
    if (newTag.trim()) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (index) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use the restaurantId from URL if available, otherwise from selection
    const targetRestaurantId = restaurantId || selectedRestaurantId;
    
    if (!targetRestaurantId || targetRestaurantId === 'undefined') {
      toast.error('Please select a restaurant');
      return;
    }

    // Basic validation
    if (!formData.name.trim()) {
      toast.error('Food name is required');
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error('Valid price is required');
      return;
    }

    if (!formData.category) {
      toast.error('Category is required');
      return;
    }

    setIsLoading(true);
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        preparationTime: parseInt(formData.preparationTime) || 0,
        images: imageFiles,
        nutrition: {
          calories: formData.nutrition.calories ? parseInt(formData.nutrition.calories) : 0,
          protein: formData.nutrition.protein ? parseFloat(formData.nutrition.protein) : 0,
          carbs: formData.nutrition.carbs ? parseFloat(formData.nutrition.carbs) : 0,
          fat: formData.nutrition.fat ? parseFloat(formData.nutrition.fat) : 0
        }
      };

      if (foodId) {
        await updateFood(foodId, submitData);
        toast.success('Food item updated successfully!');
      } else {
        await createFood(targetRestaurantId, submitData);
        toast.success('Food item created successfully!');
      }

      // Navigate back to the restaurant page
      navigate(`/restaurant/${targetRestaurantId}`);
    } catch (error) {
      console.error('Error saving food item:', error);
      toast.error(error.message || 'Failed to save food item');
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state
  if (isLoading && foodId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading food data...</p>
        </div>
      </div>
    );
  }

  // Show loading state while restaurants are loading
  if (restaurantLoading && !restaurantId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your restaurants...</p>
        </div>
      </div>
    );
  }

  // If no restaurants and not loading, show create restaurant prompt
  if (!restaurantLoading && userRestaurants && userRestaurants.length === 0 && !restaurantId) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Restaurants Found</h2>
            <p className="text-gray-600 mb-6">
              You need to create a restaurant before adding food items.
            </p>
            <button
              onClick={() => navigate('/add-restaurant')}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              Create Your First Restaurant
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              {foodId ? 'Edit Food Item' : 'Add New Food Item'}
            </h1>
            <p className="text-gray-600 mt-2">
              {foodId ? 'Update your food item details' : 'Create a new food item for your restaurant'}
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Restaurant Selection - Only show if no specific restaurant in URL or user has multiple restaurants */}
            {(!restaurantId || (userRestaurants && userRestaurants.length > 1)) && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Restaurant *
                </label>
                <select
                  value={selectedRestaurantId}
                  onChange={(e) => setSelectedRestaurantId(e.target.value)}
                  className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                  disabled={!!restaurantId && userRestaurants?.length === 1}
                >
                  <option value="">Choose a restaurant</option>
                  {userRestaurants && userRestaurants.length > 0 ? (
                    userRestaurants.map(restaurant => (
                      <option key={restaurant._id} value={restaurant._id}>
                        {restaurant.name} - {restaurant.cuisine}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>No restaurants available</option>
                  )}
                </select>
              </div>
            )}

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Food Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                  placeholder="e.g., Margherita Pizza"
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
                placeholder="Describe your food item..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="preparationTime" className="block text-sm font-medium text-gray-700 mb-2">
                  Preparation Time (minutes) *
                </label>
                <input
                  type="number"
                  id="preparationTime"
                  name="preparationTime"
                  value={formData.preparationTime}
                  onChange={handleInputChange}
                  min="1"
                  className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                  placeholder="e.g., 15"
                />
              </div>
            </div>

            {/* Dietary Information */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Dietary Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isVegetarian"
                    checked={formData.isVegetarian}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Vegetarian</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isVegan"
                    checked={formData.isVegan}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Vegan</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isGlutenFree"
                    checked={formData.isGlutenFree}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Gluten Free</span>
                </label>
              </div>
            </div>

            {/* Ingredients */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Ingredients</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newIngredient}
                  onChange={(e) => setNewIngredient(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIngredient())}
                  placeholder="Add ingredient"
                  className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={addIngredient}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                  >
                    {ingredient}
                    <button
                      type="button"
                      onClick={() => removeIngredient(index)}
                      className="ml-2 text-blue-600 hover:text-blue-800 text-lg leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {formData.ingredients.length === 0 && (
                  <p className="text-gray-500 text-sm">No ingredients added yet</p>
                )}
              </div>
            </div>

            {/* Allergens */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Allergens</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newAllergen}
                  onChange={(e) => setNewAllergen(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAllergen())}
                  placeholder="Add allergen (e.g., nuts, dairy)"
                  className="flex-1 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={addAllergen}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.allergens.map((allergen, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800"
                  >
                    {allergen}
                    <button
                      type="button"
                      onClick={() => removeAllergen(index)}
                      className="ml-2 text-red-600 hover:text-red-800 text-lg leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {formData.allergens.length === 0 && (
                  <p className="text-gray-500 text-sm">No allergens specified</p>
                )}
              </div>
            </div>

            {/* Nutrition Information */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Nutrition Information (per serving)</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
                    Calories
                  </label>
                  <input
                    type="number"
                    id="calories"
                    name="calories"
                    value={formData.nutrition.calories}
                    onChange={handleNutritionChange}
                    className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-2">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    id="protein"
                    name="protein"
                    value={formData.nutrition.protein}
                    onChange={handleNutritionChange}
                    step="0.1"
                    className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-2">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    id="carbs"
                    name="carbs"
                    value={formData.nutrition.carbs}
                    onChange={handleNutritionChange}
                    step="0.1"
                    className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <label htmlFor="fat" className="block text-sm font-medium text-gray-700 mb-2">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    id="fat"
                    name="fat"
                    value={formData.nutrition.fat}
                    onChange={handleNutritionChange}
                    step="0.1"
                    className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.0"
                  />
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Images</h3>
              <div className="flex flex-wrap gap-4 mb-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {imagePreviews.length === 0 && (
                  <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
                    No images
                  </div>
                )}
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
              />
              <p className="text-gray-500 text-sm mt-2">Upload up to 5 images (max 5MB each)</p>
            </div>

            {/* Availability */}
            <div className="border-t border-gray-200 pt-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Available for ordering</span>
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || foodLoading || !selectedRestaurantId}
                className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {foodId ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  foodId ? 'Update Food Item' : 'Create Food Item'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddFood;

