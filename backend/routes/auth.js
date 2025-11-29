// const express = require('express');
// const {
//   register,
//   login,
//   getProfile,
//   updateProfile,
//   updatePassword,
//   forgotPassword,
//   resetPassword,
//   verifyEmail,
//   resendVerification,
//   logout,
//   demoLogin
// } = require('../controllers/authController');
// const { protect } = require('../middleware/auth');
// const {
//   handleValidationErrors,
//   sanitizeInput
// } = require('../middleware/validation');

// const router = express.Router();

// // Validation rules
// const { body } = require('express-validator');
// const User = require('../models/User');

// // const registerValidation = [
// //   body('name')
// //     .trim()
// //     .isLength({ min: 2, max: 50 })
// //     .withMessage('Name must be between 2 and 50 characters'),
// //   body('email')
// //     .isEmail()
// //     .withMessage('Please include a valid email')
// //     .normalizeEmail()
// //     .custom(async (email) => {
// //       const user = await User.findOne({ email });
// //       if (user) {
// //         throw new Error('Email already registered');
// //       }
// //     }),
// //   body('password')
// //     .isLength({ min: 6 })
// //     .withMessage('Password must be at least 6 characters'),
// //   body('phone')
// //     .matches(/^[6-9]\d{9}$/)
// //     .withMessage('Please enter a valid phone number')
// // ];


// const registerValidation = [
//   body('name')
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Name must be between 2 and 50 characters'),
//   body('email')
//     .isEmail()
//     .withMessage('Please include a valid email')
//     .normalizeEmail()
//     .custom(async (email) => {
//       const user = await User.findOne({ email });
//       if (user) {
//         throw new Error('Email already registered');
//       }
//       return true; // ✅ ADD THIS LINE - crucial for async validators
//     }),
//   body('password')
//     .isLength({ min: 6 })
//     .withMessage('Password must be at least 6 characters'),
//   body('phone')
//     .optional() // ✅ Make phone optional
//     .matches(/^[6-9]\d{9}$/)
//     .withMessage('Please enter a valid phone number'),
//   body('role')
//     .optional()
//     .isIn(['user', 'restaurant_owner'])
//     .withMessage('Invalid role')
// ];

// const loginValidation = [
//   body('email')
//     .isEmail()
//     .withMessage('Please include a valid email')
//     .normalizeEmail(),
//   body('password')
//     .notEmpty()
//     .withMessage('Password is required')
// ];

// const updateProfileValidation = [
//   body('name')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 })
//     .withMessage('Name must be between 2 and 50 characters'),
//   body('phone')
//     .optional()
//     .matches(/^[6-9]\d{9}$/)
//     .withMessage('Please enter a valid phone number')
// ];

// const updatePasswordValidation = [
//   body('currentPassword')
//     .notEmpty()
//     .withMessage('Current password is required'),
//   body('newPassword')
//     .isLength({ min: 6 })
//     .withMessage('New password must be at least 6 characters')
// ];

// const forgotPasswordValidation = [
//   body('email')
//     .isEmail()
//     .withMessage('Please include a valid email')
//     .normalizeEmail()
// ];

// const resetPasswordValidation = [
//   body('token')
//     .notEmpty()
//     .withMessage('Token is required'),
//   body('newPassword')
//     .isLength({ min: 6 })
//     .withMessage('New password must be at least 6 characters')
// ];

// // Public routes
// router.post('/register', 
//   sanitizeInput,
//   registerValidation,
//   handleValidationErrors,
//   register
// );

// router.post('/login',
//   sanitizeInput,
//   loginValidation,
//   handleValidationErrors,
//   login
// );

// router.post('/forgot-password',
//   sanitizeInput,
//   forgotPasswordValidation,
//   handleValidationErrors,
//   forgotPassword
// );

// router.post('/reset-password',
//   sanitizeInput,
//   resetPasswordValidation,
//   handleValidationErrors,
//   resetPassword
// );

// router.post('/verify-email', verifyEmail);

// router.post('/resend-verification',
//   sanitizeInput,
//   forgotPasswordValidation,
//   handleValidationErrors,
//   resendVerification
// );

// router.post('/demo-login', demoLogin);

// // Protected routes
// router.get('/profile', protect, getProfile);

// router.put('/profile',
//   protect,
//   sanitizeInput,
//   updateProfileValidation,
//   handleValidationErrors,
//   updateProfile
// );

// router.put('/password',
//   protect,
//   sanitizeInput,
//   updatePasswordValidation,
//   handleValidationErrors,
//   updatePassword
// );

// router.post('/logout', protect, logout);

// module.exports = router;


const express = require('express');
const {
  register,
  login,
  getProfile,
  updateProfile,
  updatePassword,
  forgotPassword,
  resetPassword,
  logout,
  demoLogin
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const { body } = require('express-validator');
const User = require('../models/User');

const registerValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail()
    .custom(async (email) => {
      const user = await User.findOne({ email });
      if (user) {
        throw new Error('Email already registered');
      }
      return true;
    }),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('phone')
    .optional()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Please enter a valid phone number'),
  body('role')
    .optional()
    .isIn(['user', 'restaurant_owner'])
    .withMessage('Invalid role')
];

const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('phone')
    .optional()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Please enter a valid phone number')
];

const updatePasswordValidation = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters')
];

const forgotPasswordValidation = [
  body('email')
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail()
];

const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('Token is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters')
];

// Public routes
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.post('/forgot-password', forgotPasswordValidation, forgotPassword);
router.post('/reset-password', resetPasswordValidation, resetPassword);
router.post('/demo-login', demoLogin);

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfileValidation, updateProfile);
router.put('/password', protect, updatePasswordValidation, updatePassword);
router.post('/logout', protect, logout);

module.exports = router;