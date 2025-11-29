// const cloudinary = require('cloudinary').v2;
// const { CloudinaryStorage } = require('multer-storage-cloudinary');

// // Configure Cloudinary
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// // Cloudinary utility functions
// const cloudinaryUtils = {
//   // Upload image to Cloudinary
//   uploadImage: async (file, folder = 'swiggy-clone') => {
//     try {
//       const result = await cloudinary.uploader.upload(file, {
//         folder: folder,
//         resource_type: 'auto',
//         quality: 'auto',
//         fetch_format: 'auto',
//       });
//       return result;
//     } catch (error) {
//       throw new Error(`Cloudinary upload error: ${error.message}`);
//     }
//   },

//   // Upload multiple images
//   uploadMultipleImages: async (files, folder = 'swiggy-clone') => {
//     try {
//       const uploadPromises = files.map(file => 
//         cloudinaryUtils.uploadImage(file, folder)
//       );
//       const results = await Promise.all(uploadPromises);
//       return results;
//     } catch (error) {
//       throw new Error(`Cloudinary multiple upload error: ${error.message}`);
//     }
//   },

//   // Delete image from Cloudinary
//   deleteImage: async (publicId) => {
//     try {
//       const result = await cloudinary.uploader.destroy(publicId);
//       return result;
//     } catch (error) {
//       throw new Error(`Cloudinary delete error: ${error.message}`);
//     }
//   },

//   // Delete multiple images
//   deleteMultipleImages: async (publicIds) => {
//     try {
//       const deletePromises = publicIds.map(publicId =>
//         cloudinaryUtils.deleteImage(publicId)
//       );
//       const results = await Promise.all(deletePromises);
//       return results;
//     } catch (error) {
//       throw new Error(`Cloudinary multiple delete error: ${error.message}`);
//     }
//   },

//   // Generate image URL with transformations
//   generateImageUrl: (publicId, transformations = {}) => {
//     return cloudinary.url(publicId, {
//       ...transformations,
//       secure: true,
//     });
//   },
// };

// // Multer storage configuration for Cloudinary
// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: 'swiggy-clone',
//     allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
//     transformation: [
//       { width: 800, height: 600, crop: 'limit' },
//       { quality: 'auto' },
//       { format: 'auto' }
//     ],
//   },
// });

// module.exports = {
//   cloudinary,
//   cloudinaryUtils,
//   storage,
// };