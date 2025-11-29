// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import {
//   Box,
//   Container,
//   Paper,
//   TextField,
//   Button,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   FormControlLabel,
//   Checkbox,
//   Chip,
//   Grid,
//   Typography,
//   Alert,
//   CircularProgress,
//   Card,
//   CardMedia,
//   IconButton,
//   Stepper,
//   Step,
//   StepLabel
// } from '@mui/material';
// import { Delete, Add, CloudUpload } from '@mui/icons-material';

// const AddFood = () => {
//   const { restaurantId } = useParams();
//   const navigate = useNavigate();
  
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [categories, setCategories] = useState([]);
//   const [categoriesLoading, setCategoriesLoading] = useState(true);
//   const [activeStep, setActiveStep] = useState(0);

//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     discountPrice: '',
//     category: '',
//     isVeg: true,
//     isAvailable: true,
//     ingredients: [''],
//     allergens: [],
//     nutrition: {
//       calories: '',
//       protein: '',
//       carbs: '',
//       fat: '',
//       fiber: ''
//     },
//     addons: [],
//     preparationTime: 15,
//     tags: []
//   });

//   const [images, setImages] = useState([]);
//   const [imagePreviews, setImagePreviews] = useState([]);

//   const steps = ['Basic Information', 'Details & Nutrition', 'Images & Finalize'];

//   // Allergen options
//   const allergenOptions = [
//     'Gluten', 'Dairy', 'Eggs', 'Soy', 'Nuts', 'Peanuts',
//     'Shellfish', 'Fish', 'Sesame', 'Mustard', 'Celery',
//     'Lupin', 'Molluscs', 'Sulphites'
//   ];

//   // Tag options
//   const tagOptions = [
//     'spicy', 'healthy', 'chef-special', 'best-seller', 'new',
//     'low-calorie', 'high-protein', 'gluten-free', 'dairy-free',
//     'organic', 'local', 'seasonal'
//   ];

//   useEffect(() => {
//     console.log('Restaurant ID from params:', restaurantId); // Debug log
//     if (restaurantId && restaurantId !== 'undefined') {
//       fetchCategories();
//     } else {
//       setError('Restaurant ID is missing. Please go back and try again.');
//       setCategoriesLoading(false);
//     }
//   }, [restaurantId]);

//   const fetchCategories = async () => {
//     try {
//       setCategoriesLoading(true);
//       console.log('Fetching categories for restaurant:', restaurantId); // Debug log
      
//       const response = await axios.get(
//         `http://localhost:5000/api/restaurants/${restaurantId}/categories`,
//         {
//           timeout: 10000,
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );
      
//       console.log('Categories response:', response.data); // Debug log
      
//       // Handle different response structures
//       if (response.data && response.data.data && Array.isArray(response.data.data.categories)) {
//         setCategories(response.data.data.categories);
//       } else if (response.data && Array.isArray(response.data.categories)) {
//         setCategories(response.data.categories);
//       } else if (Array.isArray(response.data)) {
//         setCategories(response.data);
//       } else {
//         console.warn('Unexpected categories response structure:', response.data);
//         setCategories([]);
//       }
//     } catch (error) {
//       console.error('Error fetching categories:', error);
      
//       // If categories endpoint fails, provide default categories
//       setCategories([
//         { name: 'Appetizers', count: 0 },
//         { name: 'Main Course', count: 0 },
//         { name: 'Desserts', count: 0 },
//         { name: 'Beverages', count: 0 },
//         { name: 'Salads', count: 0 },
//         { name: 'Soups', count: 0 }
//       ]);
      
//       if (error.response?.status === 404) {
//         console.log('Categories endpoint not found, using default categories');
//       } else {
//         setError('Failed to load categories. Using default categories instead.');
//       }
//     } finally {
//       setCategoriesLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
    
//     if (name.startsWith('nutrition.')) {
//       const nutritionField = name.split('.')[1];
//       setFormData(prev => ({
//         ...prev,
//         nutrition: {
//           ...prev.nutrition,
//           [nutritionField]: value
//         }
//       }));
//     } else {
//       setFormData(prev => ({
//         ...prev,
//         [name]: type === 'checkbox' ? checked : value
//       }));
//     }
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files);
//     if (files.length + images.length > 5) {
//       setError('Maximum 5 images allowed');
//       return;
//     }
    
//     setImages(prev => [...prev, ...files]);

//     // Create preview URLs
//     const previews = files.map(file => URL.createObjectURL(file));
//     setImagePreviews(prev => [...prev, ...previews]);
//   };

//   const removeImage = (index) => {
//     const newImages = [...images];
//     const newPreviews = [...imagePreviews];
    
//     // Revoke object URL to prevent memory leaks
//     URL.revokeObjectURL(newPreviews[index]);
    
//     newImages.splice(index, 1);
//     newPreviews.splice(index, 1);
    
//     setImages(newImages);
//     setImagePreviews(newPreviews);
//   };

//   const addIngredient = () => {
//     setFormData(prev => ({
//       ...prev,
//       ingredients: [...prev.ingredients, '']
//     }));
//   };

//   const removeIngredient = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       ingredients: prev.ingredients.filter((_, i) => i !== index)
//     }));
//   };

//   const handleIngredientChange = (index, value) => {
//     const newIngredients = [...formData.ingredients];
//     newIngredients[index] = value;
//     setFormData(prev => ({
//       ...prev,
//       ingredients: newIngredients
//     }));
//   };

//   const handleAllergenChange = (allergen) => {
//     setFormData(prev => ({
//       ...prev,
//       allergens: prev.allergens.includes(allergen)
//         ? prev.allergens.filter(a => a !== allergen)
//         : [...prev.allergens, allergen]
//     }));
//   };

//   const handleTagChange = (tag) => {
//     setFormData(prev => ({
//       ...prev,
//       tags: prev.tags.includes(tag)
//         ? prev.tags.filter(t => t !== tag)
//         : [...prev.tags, tag]
//     }));
//   };

//   const addAddon = () => {
//     setFormData(prev => ({
//       ...prev,
//       addons: [...prev.addons, { name: '', price: 0, isAvailable: true }]
//     }));
//   };

//   const removeAddon = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       addons: prev.addons.filter((_, i) => i !== index)
//     }));
//   };

//   const handleAddonChange = (index, field, value) => {
//     const newAddons = [...formData.addons];
//     newAddons[index][field] = field === 'price' ? parseFloat(value) || 0 : value;
//     setFormData(prev => ({
//       ...prev,
//       addons: newAddons
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!restaurantId || restaurantId === 'undefined') {
//       setError('Invalid restaurant ID. Please go back and try again.');
//       return;
//     }

//     // Basic validation
//     if (!formData.name || !formData.price || !formData.category) {
//       setError('Please fill in all required fields: Name, Price, and Category');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       const submitData = new FormData();
      
//       // Append basic form data
//       submitData.append('name', formData.name);
//       submitData.append('description', formData.description);
//       submitData.append('price', parseFloat(formData.price));
//       submitData.append('category', formData.category);
//       submitData.append('isVeg', formData.isVeg);
//       submitData.append('isAvailable', formData.isAvailable);
//       submitData.append('preparationTime', parseInt(formData.preparationTime));
      
//       // Append optional fields if they exist
//       if (formData.discountPrice) {
//         submitData.append('discountPrice', parseFloat(formData.discountPrice));
//       }
      
//       // Append arrays and objects as JSON strings
//       submitData.append('ingredients', JSON.stringify(formData.ingredients.filter(ing => ing.trim() !== '')));
//       submitData.append('allergens', JSON.stringify(formData.allergens));
//       submitData.append('tags', JSON.stringify(formData.tags));
//       submitData.append('nutrition', JSON.stringify(formData.nutrition));
//       submitData.append('addons', JSON.stringify(formData.addons));

//       // Append images
//       images.forEach(image => {
//         submitData.append('images', image);
//       });

//       const token = localStorage.getItem('token');
//       const response = await axios.post(
//         `http://localhost:5000/api/restaurants/${restaurantId}/foods`,
//         submitData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//             ...(token && { 'Authorization': `Bearer ${token}` })
//           },
//           timeout: 30000
//         }
//       );

//       setSuccess('Food item created successfully!');
//       setTimeout(() => {
//         navigate(`/restaurants/${restaurantId}/foods`);
//       }, 2000);

//     } catch (error) {
//       console.error('Create food error:', error);
//       setError(
//         error.response?.data?.message || 
//         error.response?.data?.error ||
//         'Error creating food item. Please try again.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNext = () => {
//     // Basic validation before proceeding to next step
//     if (activeStep === 0) {
//       if (!formData.name || !formData.price || !formData.category) {
//         setError('Please fill in all required fields: Name, Price, and Category');
//         return;
//       }
//     }
//     setError('');
//     setActiveStep((prev) => prev + 1);
//   };

//   const handleBack = () => {
//     setActiveStep((prev) => prev - 1);
//   };

//   const getStepContent = (step) => {
//     switch (step) {
//       case 0:
//         return (
//           <Grid container spacing={3}>
//             <Grid xs={12}>
//               <TextField
//                 fullWidth
//                 label="Food Name *"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 required
//                 error={!formData.name}
//                 helperText={!formData.name ? "Food name is required" : "Enter a descriptive name for your food item"}
//               />
//             </Grid>

//             <Grid xs={12}>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 label="Description *"
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 required
//                 error={!formData.description}
//                 helperText={!formData.description ? "Description is required" : "Describe your food item (10-500 characters)"}
//               />
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Price *"
//                 name="price"
//                 value={formData.price}
//                 onChange={handleInputChange}
//                 required
//                 error={!formData.price}
//                 InputProps={{ inputProps: { min: 1, max: 10000, step: 0.01 } }}
//                 helperText={!formData.price ? "Price is required" : ""}
//               />
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Discount Price (Optional)"
//                 name="discountPrice"
//                 value={formData.discountPrice}
//                 onChange={handleInputChange}
//                 InputProps={{ inputProps: { min: 1, max: 10000, step: 0.01 } }}
//                 helperText="Must be less than regular price"
//               />
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <FormControl fullWidth required error={!formData.category}>
//                 <InputLabel>Category *</InputLabel>
//                 <Select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleInputChange}
//                   label="Category *"
//                   disabled={categoriesLoading}
//                 >
//                   {categoriesLoading ? (
//                     <MenuItem disabled>Loading categories...</MenuItem>
//                   ) : (
//                     categories.map((cat) => (
//                       <MenuItem key={cat.name || cat._id} value={cat.name || cat._id}>
//                         {cat.name} {cat.count !== undefined && `(${cat.count} items)`}
//                       </MenuItem>
//                     ))
//                   )}
//                 </Select>
//                 {!formData.category && (
//                   <Typography variant="caption" color="error">
//                     Category is required
//                   </Typography>
//                 )}
//               </FormControl>
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Preparation Time (minutes)"
//                 name="preparationTime"
//                 value={formData.preparationTime}
//                 onChange={handleInputChange}
//                 InputProps={{ inputProps: { min: 5, max: 120 } }}
//               />
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     checked={formData.isVeg}
//                     onChange={handleInputChange}
//                     name="isVeg"
//                   />
//                 }
//                 label="Vegetarian"
//               />
//             </Grid>

//             <Grid xs={12} sm={6}>
//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     checked={formData.isAvailable}
//                     onChange={handleInputChange}
//                     name="isAvailable"
//                   />
//                 }
//                 label="Available for Order"
//               />
//             </Grid>
//           </Grid>
//         );

//       case 1:
//         return (
//           <Grid container spacing={3}>
//             {/* Ingredients */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Ingredients
//               </Typography>
//               {formData.ingredients.map((ingredient, index) => (
//                 <Box key={index} sx={{ mb: 2, display: 'flex', gap: 1 }}>
//                   <TextField
//                     fullWidth
//                     label={`Ingredient ${index + 1}`}
//                     value={ingredient}
//                     onChange={(e) => handleIngredientChange(index, e.target.value)}
//                     placeholder="Enter ingredient name"
//                   />
//                   {formData.ingredients.length > 1 && (
//                     <IconButton 
//                       onClick={() => removeIngredient(index)}
//                       color="error"
//                     >
//                       <Delete />
//                     </IconButton>
//                   )}
//                 </Box>
//               ))}
//               <Button
//                 startIcon={<Add />}
//                 onClick={addIngredient}
//                 variant="outlined"
//               >
//                 Add Ingredient
//               </Button>
//             </Grid>

//             {/* Allergens */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Allergens
//               </Typography>
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                 {allergenOptions.map((allergen) => (
//                   <Chip
//                     key={allergen}
//                     label={allergen}
//                     onClick={() => handleAllergenChange(allergen)}
//                     color={formData.allergens.includes(allergen) ? 'primary' : 'default'}
//                     variant={formData.allergens.includes(allergen) ? 'filled' : 'outlined'}
//                   />
//                 ))}
//               </Box>
//             </Grid>

//             {/* Nutrition Information */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Nutrition Information (per serving)
//               </Typography>
//               <Grid container spacing={2}>
//                 <Grid xs={12} sm={6} md={4}>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     label="Calories"
//                     name="nutrition.calories"
//                     value={formData.nutrition.calories}
//                     onChange={handleInputChange}
//                     InputProps={{ inputProps: { min: 0 } }}
//                   />
//                 </Grid>
//                 <Grid xs={12} sm={6} md={4}>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     label="Protein (g)"
//                     name="nutrition.protein"
//                     value={formData.nutrition.protein}
//                     onChange={handleInputChange}
//                     InputProps={{ inputProps: { min: 0, step: 0.1 } }}
//                   />
//                 </Grid>
//                 <Grid xs={12} sm={6} md={4}>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     label="Carbs (g)"
//                     name="nutrition.carbs"
//                     value={formData.nutrition.carbs}
//                     onChange={handleInputChange}
//                     InputProps={{ inputProps: { min: 0, step: 0.1 } }}
//                   />
//                 </Grid>
//                 <Grid xs={12} sm={6} md={4}>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     label="Fat (g)"
//                     name="nutrition.fat"
//                     value={formData.nutrition.fat}
//                     onChange={handleInputChange}
//                     InputProps={{ inputProps: { min: 0, step: 0.1 } }}
//                   />
//                 </Grid>
//                 <Grid xs={12} sm={6} md={4}>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     label="Fiber (g)"
//                     name="nutrition.fiber"
//                     value={formData.nutrition.fiber}
//                     onChange={handleInputChange}
//                     InputProps={{ inputProps: { min: 0, step: 0.1 } }}
//                   />
//                 </Grid>
//               </Grid>
//             </Grid>

//             {/* Tags */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Tags
//               </Typography>
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                 {tagOptions.map((tag) => (
//                   <Chip
//                     key={tag}
//                     label={tag.replace('-', ' ')}
//                     onClick={() => handleTagChange(tag)}
//                     color={formData.tags.includes(tag) ? 'primary' : 'default'}
//                     variant={formData.tags.includes(tag) ? 'filled' : 'outlined'}
//                   />
//                 ))}
//               </Box>
//             </Grid>

//             {/* Addons */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Addons
//               </Typography>
//               {formData.addons.map((addon, index) => (
//                 <Card key={index} sx={{ mb: 2, p: 2 }}>
//                   <Grid container spacing={2} alignItems="center">
//                     <Grid xs={12} sm={5}>
//                       <TextField
//                         fullWidth
//                         label="Addon Name"
//                         value={addon.name}
//                         onChange={(e) => handleAddonChange(index, 'name', e.target.value)}
//                       />
//                     </Grid>
//                     <Grid xs={12} sm={4}>
//                       <TextField
//                         fullWidth
//                         type="number"
//                         label="Price"
//                         value={addon.price}
//                         onChange={(e) => handleAddonChange(index, 'price', e.target.value)}
//                         InputProps={{ inputProps: { min: 0, step: 0.01 } }}
//                       />
//                     </Grid>
//                     <Grid xs={12} sm={2}>
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={addon.isAvailable}
//                             onChange={(e) => handleAddonChange(index, 'isAvailable', e.target.checked)}
//                           />
//                         }
//                         label="Available"
//                       />
//                     </Grid>
//                     <Grid xs={12} sm={1}>
//                       <IconButton 
//                         onClick={() => removeAddon(index)}
//                         color="error"
//                       >
//                         <Delete />
//                       </IconButton>
//                     </Grid>
//                   </Grid>
//                 </Card>
//               ))}
//               <Button
//                 startIcon={<Add />}
//                 onClick={addAddon}
//                 variant="outlined"
//               >
//                 Add Addon
//               </Button>
//             </Grid>
//           </Grid>
//         );

//       case 2:
//         return (
//           <Grid container spacing={3}>
//             {/* Image Upload */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Food Images (Max 5)
//               </Typography>
//               <input
//                 accept="image/*"
//                 style={{ display: 'none' }}
//                 id="food-images"
//                 multiple
//                 type="file"
//                 onChange={handleImageChange}
//                 disabled={images.length >= 5}
//               />
//               <label htmlFor="food-images">
//                 <Button
//                   variant="outlined"
//                   component="span"
//                   startIcon={<CloudUpload />}
//                   sx={{ mb: 2 }}
//                   disabled={images.length >= 5}
//                 >
//                   Upload Images ({images.length}/5)
//                 </Button>
//               </label>

//               <Grid container spacing={2}>
//                 {imagePreviews.map((preview, index) => (
//                   <Grid xs={12} sm={6} md={4} key={index}>
//                     <Card>
//                       <CardMedia
//                         component="img"
//                         height="140"
//                         image={preview}
//                         alt={`Preview ${index + 1}`}
//                       />
//                       <Box sx={{ p: 1, display: 'flex', justifyContent: 'center' }}>
//                         <IconButton 
//                           onClick={() => removeImage(index)}
//                           color="error"
//                           size="small"
//                         >
//                           <Delete />
//                         </IconButton>
//                       </Box>
//                     </Card>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Grid>

//             {/* Summary */}
//             <Grid xs={12}>
//               <Typography variant="h6" gutterBottom>
//                 Summary
//               </Typography>
//               <Paper sx={{ p: 2 }}>
//                 <Grid container spacing={2}>
//                   <Grid xs={12} sm={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Name: {formData.name}
//                     </Typography>
//                   </Grid>
//                   <Grid xs={12} sm={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Price: ${formData.price}
//                     </Typography>
//                   </Grid>
//                   <Grid xs={12} sm={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Category: {formData.category}
//                     </Typography>
//                   </Grid>
//                   <Grid xs={12} sm={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Vegetarian: {formData.isVeg ? 'Yes' : 'No'}
//                     </Typography>
//                   </Grid>
//                   <Grid xs={12}>
//                     <Typography variant="body2" color="text.secondary">
//                       Description: {formData.description}
//                     </Typography>
//                   </Grid>
//                 </Grid>
//               </Paper>
//             </Grid>
//           </Grid>
//         );

//       default:
//         return 'Unknown step';
//     }
//   };

//   if (!restaurantId || restaurantId === 'undefined') {
//     return (
//       <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
//         <Alert severity="error">
//           Invalid restaurant ID. Please go back and try again.
//         </Alert>
//         <Button 
//           variant="contained" 
//           sx={{ mt: 2 }}
//           onClick={() => navigate(-1)}
//         >
//           Go Back
//         </Button>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
//       <Paper sx={{ p: 4 }}>
//         <Typography variant="h4" component="h1" gutterBottom>
//           Add New Food Item
//         </Typography>

//         {error && (
//           <Alert severity="error" sx={{ mb: 2 }}>
//             {error}
//           </Alert>
//         )}

//         {success && (
//           <Alert severity="success" sx={{ mb: 2 }}>
//             {success}
//           </Alert>
//         )}

//         <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//           {steps.map((label) => (
//             <Step key={label}>
//               <StepLabel>{label}</StepLabel>
//             </Step>
//           ))}
//         </Stepper>

//         <form onSubmit={handleSubmit}>
//           {getStepContent(activeStep)}

//           <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
//             <Button
//               disabled={activeStep === 0}
//               onClick={handleBack}
//             >
//               Back
//             </Button>

//             <Box>
//               {activeStep < steps.length - 1 ? (
//                 <Button variant="contained" onClick={handleNext}>
//                   Next
//                 </Button>
//               ) : (
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={loading}
//                   startIcon={loading && <CircularProgress size={20} />}
//                 >
//                   {loading ? 'Creating...' : 'Create Food Item'}
//                 </Button>
//               )}
//             </Box>
//           </Box>
//         </form>
//       </Paper>
//     </Container>
//   );
// };

// export default AddFood;