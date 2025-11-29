

// const User = require('../models/User');
// const { sendTokenResponse, generateToken } = require('../middleware/auth');
// const { validationResult } = require('express-validator');
// const emailService = require('../utils/emailService');

// // @desc    Register user
// // @route   POST /api/auth/register
// // @access  Public
// exports.register = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const { name, email, password, phone, role } = req.body;

//     // Check if user exists
//     const existingUser = await User.findOne({ email: email.toLowerCase() });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: 'User already exists with this email'
//       });
//     }

//     // Create user
//     const user = await User.create({
//       name,
//       email: email.toLowerCase(),
//       password,
//       phone,
//       role: role || 'user'
//     });

//     // Generate verification token
//     const verificationToken = generateToken(user._id);

//     // Send verification email with better error handling
//     try {
//       const emailResult = await emailService.sendVerificationEmail(user.email, user.name, verificationToken);
      
//       if (emailResult.simulated) {
//         console.log('📧 Verification email simulated - check server logs for details');
//         // You might want to log this for development
//       } else {
//         console.log('✅ Verification email sent successfully');
//       }
//     } catch (emailError) {
//       console.error('Email verification send failed:', emailError.message);
//       // Continue registration even if email fails - don't block user registration
//     }

//     // Get fresh user without password for response
//     const userWithoutPassword = await User.findById(user._id);
    
//     // Include email status in response for development
//     const response = {
//       success: true,
//       data: {
//         user: userWithoutPassword.formattedInfo,
//         token: userWithoutPassword.getSignedJwtToken()
//       },
//       message: 'Registration successful'
//     };

//     // Add email note for development
//     if (process.env.NODE_ENV === 'development') {
//       response.emailStatus = 'Check server logs for email delivery status';
//     }

//     res.status(201).json(response);
//   } catch (error) {
//     console.error('Register error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error in user registration',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// };

// // @desc    Login user
// // @route   POST /api/auth/login
// // @access  Public
// exports.login = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const { email, password } = req.body;

//     // Check if user exists and password is correct
//     const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    
//     if (!user || !(await user.correctPassword(password, user.password))) {
//       return res.status(401).json({
//         success: false,
//         message: 'Invalid email or password'
//       });
//     }

//     if (!user.isActive) {
//       return res.status(401).json({
//         success: false,
//         message: 'Account has been deactivated. Please contact support.'
//       });
//     }

//     // Update last login
//     user.lastLogin = new Date();
//     await user.save();

//     sendTokenResponse(user, 200, res);
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error in user login',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// };

// // @desc    Get current logged in user
// // @route   GET /api/auth/profile
// // @access  Private
// exports.getProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
    
//     res.status(200).json({
//       success: true,
//       data: {
//         user: user.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Get profile error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching user profile'
//     });
//   }
// };

// // @desc    Update user profile
// // @route   PUT /api/auth/profile
// // @access  Private
// exports.updateProfile = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const fieldsToUpdate = {
//       name: req.body.name,
//       phone: req.body.phone
//     };

//     // Remove undefined fields
//     Object.keys(fieldsToUpdate).forEach(key => {
//       if (fieldsToUpdate[key] === undefined) {
//         delete fieldsToUpdate[key];
//       }
//     });

//     const user = await User.findByIdAndUpdate(
//       req.user.id,
//       fieldsToUpdate,
//       {
//         new: true,
//         runValidators: true
//       }
//     );

//     res.status(200).json({
//       success: true,
//       data: {
//         user: user.formattedInfo
//       }
//     });
//   } catch (error) {
//     console.error('Update profile error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating user profile'
//     });
//   }
// };

// // @desc    Update password
// // @route   PUT /api/auth/password
// // @access  Private
// exports.updatePassword = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const user = await User.findById(req.user.id).select('+password');

//     // Check current password
//     const isCurrentPasswordCorrect = await user.correctPassword(
//       req.body.currentPassword,
//       user.password
//     );

//     if (!isCurrentPasswordCorrect) {
//       return res.status(401).json({
//         success: false,
//         message: 'Current password is incorrect'
//       });
//     }

//     user.password = req.body.newPassword;
//     await user.save();

//     sendTokenResponse(user, 200, res);
//   } catch (error) {
//     console.error('Update password error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error updating password'
//     });
//   }
// };

// // @desc    Forgot password
// // @route   POST /api/auth/forgot-password
// // @access  Public
// exports.forgotPassword = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const user = await User.findOne({ email: req.body.email.toLowerCase() });

//     if (!user) {
//       // Don't reveal if user exists or not
//       return res.status(200).json({
//         success: true,
//         message: 'If your email is registered, you will receive a password reset link'
//       });
//     }

//     // Generate reset token
//     const resetToken = generateToken(user._id);

//     // Send reset email with better error handling
//     try {
//       const emailResult = await emailService.sendPasswordResetEmail(user.email, user.name, resetToken);
      
//       if (emailResult.simulated) {
//         console.log('📧 Password reset email simulated');
//         // For password reset, you might want to handle this differently
//         // since users actually need the reset link
//         return res.status(200).json({
//           success: true,
//           message: 'Password reset process initiated. Check server logs for reset link.',
//           debug: {
//             resetToken: process.env.NODE_ENV === 'development' ? resetToken : undefined,
//             note: 'In production, this would be sent via email'
//           }
//         });
//       }
      
//       console.log('✅ Password reset email sent successfully');
      
//     } catch (emailError) {
//       console.error('Password reset email send failed:', emailError.message);
//       return res.status(500).json({
//         success: false,
//         message: 'Error sending password reset email. Please try again later.'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Password reset link sent to your email'
//     });
//   } catch (error) {
//     console.error('Forgot password error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error in password reset process'
//     });
//   }
// };

// // @desc    Reset password
// // @route   POST /api/auth/reset-password
// // @access  Public
// exports.resetPassword = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     // Verify token
//     const jwt = require('jsonwebtoken');
//     const decoded = jwt.verify(req.body.token, process.env.JWT_SECRET);

//     const user = await User.findById(decoded.id);

//     if (!user) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid or expired reset token'
//       });
//     }

//     user.password = req.body.newPassword;
//     await user.save();

//     res.status(200).json({
//       success: true,
//       message: 'Password reset successfully'
//     });
//   } catch (error) {
//     console.error('Reset password error:', error);
//     if (error.name === 'JsonWebTokenError') {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid or expired reset token'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error resetting password'
//     });
//   }
// };

// // @desc    Verify email
// // @route   POST /api/auth/verify-email
// // @access  Public
// exports.verifyEmail = async (req, res) => {
//   try {
//     const jwt = require('jsonwebtoken');
//     const decoded = jwt.verify(req.body.token, process.env.JWT_SECRET);

//     const user = await User.findById(decoded.id);

//     if (!user) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid verification token'
//       });
//     }

//     if (user.isVerified) {
//       return res.status(400).json({
//         success: false,
//         message: 'Email is already verified'
//       });
//     }

//     user.isVerified = true;
//     user.verifiedAt = new Date();
//     await user.save();

//     res.status(200).json({
//       success: true,
//       message: 'Email verified successfully'
//     });
//   } catch (error) {
//     console.error('Verify email error:', error);
//     if (error.name === 'JsonWebTokenError') {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid or expired verification token'
//       });
//     }
//     res.status(500).json({
//       success: false,
//       message: 'Error verifying email'
//     });
//   }
// };

// // @desc    Resend verification email
// // @route   POST /api/auth/resend-verification
// // @access  Public
// exports.resendVerification = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         success: false,
//         message: 'Validation failed',
//         errors: errors.array()
//       });
//     }

//     const user = await User.findOne({ email: req.body.email.toLowerCase() });

//     if (!user) {
//       // Don't reveal if user exists or not
//       return res.status(200).json({
//         success: true,
//         message: 'If your email is registered, you will receive a verification email'
//       });
//     }

//     if (user.isVerified) {
//       return res.status(400).json({
//         success: false,
//         message: 'Email is already verified'
//       });
//     }

//     // Generate verification token
//     const verificationToken = generateToken(user._id);

//     // Send verification email with better error handling
//     try {
//       const emailResult = await emailService.sendVerificationEmail(user.email, user.name, verificationToken);
      
//       if (emailResult.simulated) {
//         console.log('📧 Verification resend email simulated');
//         return res.status(200).json({
//           success: true,
//           message: 'Verification email would be sent in production. Check server logs for details.'
//         });
//       }
      
//       console.log('✅ Verification resend email sent successfully');
      
//     } catch (emailError) {
//       console.error('Verification email send failed:', emailError.message);
//       return res.status(500).json({
//         success: false,
//         message: 'Error sending verification email. Please try again later.'
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Verification email sent successfully'
//     });
//   } catch (error) {
//     console.error('Resend verification error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error resending verification email'
//     });
//   }
// };

// // @desc    Logout user
// // @route   POST /api/auth/logout
// // @access  Private
// exports.logout = async (req, res) => {
//   try {
//     res.cookie('token', 'none', {
//       expires: new Date(Date.now() + 10 * 1000),
//       httpOnly: true
//     });

//     res.status(200).json({
//       success: true,
//       message: 'User logged out successfully'
//     });
//   } catch (error) {
//     console.error('Logout error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error logging out'
//     });
//   }
// };

// // @desc    Demo login for testing
// // @route   POST /api/auth/demo-login
// // @access  Public
// exports.demoLogin = async (req, res) => {
//   try {
//     const { role = 'user' } = req.body;
    
//     const demoUsers = {
//       user: {
//         email: 'demo@user.com',
//         password: '123456'
//       },
//       owner: {
//         email: 'demo@owner.com', 
//         password: '123456'
//       },
//       admin: {
//         email: 'demo@admin.com',
//         password: '123456'
//       }
//     };

//     const credentials = demoUsers[role];
//     if (!credentials) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid demo role'
//       });
//     }

//     // Use the login logic
//     req.body = credentials;
//     return exports.login(req, res);
//   } catch (error) {
//     console.error('Demo login error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error in demo login'
//     });
//   }
// };

// // @desc    Check email service status
// // @route   GET /api/auth/email-status
// // @access  Public (or restrict to admin in production)
// exports.getEmailStatus = async (req, res) => {
//   try {
//     const status = emailService.getStatus();
    
//     res.status(200).json({
//       success: true,
//       data: {
//         emailService: status,
//         environment: process.env.NODE_ENV,
//         hasEmailUser: !!process.env.EMAIL_USER,
//         hasEmailPass: !!process.env.EMAIL_PASS
//       }
//     });
//   } catch (error) {
//     console.error('Email status check error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error checking email service status'
//     });
//   }
// };




const User = require('../models/User');
const { sendTokenResponse, generateToken } = require('../middleware/auth');
const { validationResult } = require('express-validator');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, password, phone, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      phone,
      role: role || 'user'
    });

    // Auto-verify user since email verification is removed
    user.isVerified = true;
    user.verifiedAt = new Date();
    await user.save();

    // Get fresh user without password for response
    const userWithoutPassword = await User.findById(user._id);
    
    res.status(201).json({
      success: true,
      data: {
        user: userWithoutPassword.formattedInfo,
        token: userWithoutPassword.getSignedJwtToken()
      },
      message: 'Registration successful'
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in user registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Check if user exists and password is correct
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account has been deactivated. Please contact support.'
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    sendTokenResponse(user, 200, res);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in user login',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user profile'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const fieldsToUpdate = {
      name: req.body.name,
      phone: req.body.phone
    };

    // Remove undefined fields
    Object.keys(fieldsToUpdate).forEach(key => {
      if (fieldsToUpdate[key] === undefined) {
        delete fieldsToUpdate[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      fieldsToUpdate,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: {
        user: user.formattedInfo
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user profile'
    });
  }
};

// @desc    Update password
// @route   PUT /api/auth/password
// @access  Private
exports.updatePassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const user = await User.findById(req.user.id).select('+password');

    // Check current password
    const isCurrentPasswordCorrect = await user.correctPassword(
      req.body.currentPassword,
      user.password
    );

    if (!isCurrentPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    user.password = req.body.newPassword;
    await user.save();

    sendTokenResponse(user, 200, res);
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating password'
    });
  }
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const user = await User.findOne({ email: req.body.email.toLowerCase() });

    if (!user) {
      // Don't reveal if user exists or not
      return res.status(200).json({
        success: true,
        message: 'If your email is registered, you will receive a password reset link'
      });
    }

    // Generate reset token
    const resetToken = generateToken(user._id);

    // Since email is removed, return the token for development purposes
    res.status(200).json({
      success: true,
      message: 'Password reset token generated',
      data: {
        resetToken: process.env.NODE_ENV === 'development' ? resetToken : undefined
      },
      note: 'In a production system with email, this token would be sent via email'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in password reset process'
    });
  }
};

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
exports.resetPassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Verify token
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(req.body.token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token'
      });
    }

    user.password = req.body.newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error('Reset password error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error resetting password'
    });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  try {
    res.cookie('token', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true
    });

    res.status(200).json({
      success: true,
      message: 'User logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Error logging out'
    });
  }
};

// @desc    Demo login for testing
// @route   POST /api/auth/demo-login
// @access  Public
exports.demoLogin = async (req, res) => {
  try {
    const { role = 'user' } = req.body;
    
    const demoUsers = {
      user: {
        email: 'demo@user.com',
        password: '123456'
      },
      owner: {
        email: 'demo@owner.com', 
        password: '123456'
      },
      admin: {
        email: 'demo@admin.com',
        password: '123456'
      }
    };

    const credentials = demoUsers[role];
    if (!credentials) {
      return res.status(400).json({
        success: false,
        message: 'Invalid demo role'
      });
    }

    // Use the login logic
    req.body = credentials;
    return exports.login(req, res);
  } catch (error) {
    console.error('Demo login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in demo login'
    });
  }
};