import { VALIDATION_PATTERNS, ERROR_MESSAGES } from './constants';

// Base validator class
class Validator {
  constructor(value, fieldName = 'Field') {
    this.value = value;
    this.fieldName = fieldName;
    this.errors = [];
  }

  required(message = `${this.fieldName} is required`) {
    if (!this.value && this.value !== 0) {
      this.errors.push(message);
    }
    return this;
  }

  email(message = 'Please enter a valid email address') {
    if (this.value && !VALIDATION_PATTERNS.EMAIL.test(this.value)) {
      this.errors.push(message);
    }
    return this;
  }

  phone(message = 'Please enter a valid phone number') {
    if (this.value && !VALIDATION_PATTERNS.PHONE.test(this.value)) {
      this.errors.push(message);
    }
    return this;
  }

  minLength(min, message = `${this.fieldName} must be at least ${min} characters`) {
    if (this.value && this.value.length < min) {
      this.errors.push(message);
    }
    return this;
  }

  maxLength(max, message = `${this.fieldName} must be less than ${max} characters`) {
    if (this.value && this.value.length > max) {
      this.errors.push(message);
    }
    return this;
  }

  pattern(pattern, message = `${this.fieldName} format is invalid`) {
    if (this.value && !pattern.test(this.value)) {
      this.errors.push(message);
    }
    return this;
  }

  min(min, message = `${this.fieldName} must be at least ${min}`) {
    if (this.value !== null && this.value !== undefined && Number(this.value) < min) {
      this.errors.push(message);
    }
    return this;
  }

  max(max, message = `${this.fieldName} must be less than ${max}`) {
    if (this.value !== null && this.value !== undefined && Number(this.value) > max) {
      this.errors.push(message);
    }
    return this;
  }

  custom(validator, message) {
    if (this.value && !validator(this.value)) {
      this.errors.push(message);
    }
    return this;
  }

  validate() {
    return {
      isValid: this.errors.length === 0,
      errors: this.errors,
      firstError: this.errors[0] || null,
    };
  }
}

// Create validator instance
export const validate = (value, fieldName = 'Field') => {
  return new Validator(value, fieldName);
};

// Common validation rules
export const validationRules = {
  // User validation
  name: (value) =>
    validate(value, 'Name')
      .required()
      .minLength(2)
      .maxLength(50)
      .pattern(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces')
      .validate(),

  email: (value) =>
    validate(value, 'Email')
      .required()
      .email()
      .validate(),

  phone: (value) =>
    validate(value, 'Phone number')
      .required()
      .phone()
      .validate(),

  password: (value) =>
    validate(value, 'Password')
      .required()
      .minLength(6, 'Password must be at least 6 characters')
      .maxLength(50, 'Password must be less than 50 characters')
      .validate(),

  confirmPassword: (password, confirmPassword) =>
    validate(confirmPassword, 'Confirm password')
      .required()
      .custom(
        (value) => value === password,
        'Passwords do not match'
      )
      .validate(),

  // Address validation
  address: (value) =>
    validate(value, 'Address')
      .required()
      .minLength(10, 'Address must be at least 10 characters')
      .maxLength(200, 'Address must be less than 200 characters')
      .validate(),

  city: (value) =>
    validate(value, 'City')
      .required()
      .minLength(2, 'City must be at least 2 characters')
      .maxLength(50, 'City must be less than 50 characters')
      .validate(),

  state: (value) =>
    validate(value, 'State')
      .required()
      .minLength(2, 'State must be at least 2 characters')
      .maxLength(50, 'State must be less than 50 characters')
      .validate(),

  pincode: (value) =>
    validate(value, 'Pincode')
      .required()
      .pattern(VALIDATION_PATTERNS.PINCODE, 'Pincode must be 6 digits')
      .validate(),

  // Restaurant validation
  restaurantName: (value) =>
    validate(value, 'Restaurant name')
      .required()
      .minLength(3, 'Restaurant name must be at least 3 characters')
      .maxLength(100, 'Restaurant name must be less than 100 characters')
      .validate(),

  restaurantDescription: (value) =>
    validate(value, 'Description')
      .required()
      .minLength(10, 'Description must be at least 10 characters')
      .maxLength(500, 'Description must be less than 500 characters')
      .validate(),

  cuisine: (value) =>
    validate(value, 'Cuisine')
      .required('Please select at least one cuisine')
      .validate(),

  // Food item validation
  foodName: (value) =>
    validate(value, 'Food name')
      .required()
      .minLength(2, 'Food name must be at least 2 characters')
      .maxLength(100, 'Food name must be less than 100 characters')
      .validate(),

  foodDescription: (value) =>
    validate(value, 'Description')
      .required()
      .minLength(10, 'Description must be at least 10 characters')
      .maxLength(300, 'Description must be less than 300 characters')
      .validate(),

  foodPrice: (value) =>
    validate(value, 'Price')
      .required()
      .min(1, 'Price must be at least ₹1')
      .max(10000, 'Price must be less than ₹10,000')
      .validate(),

  // Order validation
  deliveryInstructions: (value) =>
    validate(value, 'Delivery instructions')
      .maxLength(200, 'Instructions must be less than 200 characters')
      .validate(),

  // Review validation
  reviewRating: (value) =>
    validate(value, 'Rating')
      .required('Please select a rating')
      .min(1, 'Rating must be at least 1')
      .max(5, 'Rating must be at most 5')
      .validate(),

  reviewComment: (value) =>
    validate(value, 'Review')
      .required('Please write a review')
      .minLength(10, 'Review must be at least 10 characters')
      .maxLength(500, 'Review must be less than 500 characters')
      .validate(),
};

// Form validators
export const formValidators = {
  // Login form validator
  login: (data) => {
    const errors = {};

    const emailValidation = validationRules.email(data.email);
    if (!emailValidation.isValid) {
      errors.email = emailValidation.firstError;
    }

    const passwordValidation = validationRules.password(data.password);
    if (!passwordValidation.isValid) {
      errors.password = passwordValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Registration form validator
  register: (data) => {
    const errors = {};

    const nameValidation = validationRules.name(data.name);
    if (!nameValidation.isValid) {
      errors.name = nameValidation.firstError;
    }

    const emailValidation = validationRules.email(data.email);
    if (!emailValidation.isValid) {
      errors.email = emailValidation.firstError;
    }

    const phoneValidation = validationRules.phone(data.phone);
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.firstError;
    }

    const passwordValidation = validationRules.password(data.password);
    if (!passwordValidation.isValid) {
      errors.password = passwordValidation.firstError;
    }

    const confirmPasswordValidation = validationRules.confirmPassword(
      data.password,
      data.confirmPassword
    );
    if (!confirmPasswordValidation.isValid) {
      errors.confirmPassword = confirmPasswordValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Address form validator
  address: (data) => {
    const errors = {};

    const addressValidation = validationRules.address(data.address);
    if (!addressValidation.isValid) {
      errors.address = addressValidation.firstError;
    }

    const cityValidation = validationRules.city(data.city);
    if (!cityValidation.isValid) {
      errors.city = cityValidation.firstError;
    }

    const stateValidation = validationRules.state(data.state);
    if (!stateValidation.isValid) {
      errors.state = stateValidation.firstError;
    }

    const pincodeValidation = validationRules.pincode(data.pincode);
    if (!pincodeValidation.isValid) {
      errors.pincode = pincodeValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Restaurant form validator
  restaurant: (data) => {
    const errors = {};

    const nameValidation = validationRules.restaurantName(data.name);
    if (!nameValidation.isValid) {
      errors.name = nameValidation.firstError;
    }

    const descriptionValidation = validationRules.restaurantDescription(data.description);
    if (!descriptionValidation.isValid) {
      errors.description = descriptionValidation.firstError;
    }

    const cuisineValidation = validationRules.cuisine(data.cuisine);
    if (!cuisineValidation.isValid) {
      errors.cuisine = cuisineValidation.firstError;
    }

    const addressValidation = validationRules.address(data.address?.street);
    if (!addressValidation.isValid) {
      errors.address = addressValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Food item form validator
  foodItem: (data) => {
    const errors = {};

    const nameValidation = validationRules.foodName(data.name);
    if (!nameValidation.isValid) {
      errors.name = nameValidation.firstError;
    }

    const descriptionValidation = validationRules.foodDescription(data.description);
    if (!descriptionValidation.isValid) {
      errors.description = descriptionValidation.firstError;
    }

    const priceValidation = validationRules.foodPrice(data.price);
    if (!priceValidation.isValid) {
      errors.price = priceValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Review form validator
  review: (data) => {
    const errors = {};

    const ratingValidation = validationRules.reviewRating(data.rating);
    if (!ratingValidation.isValid) {
      errors.rating = ratingValidation.firstError;
    }

    const commentValidation = validationRules.reviewComment(data.comment);
    if (!commentValidation.isValid) {
      errors.comment = commentValidation.firstError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

// Async validators
export const asyncValidators = {
  // Check if email is available
  checkEmailAvailability: async (email) => {
    // This would typically make an API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Demo: consider some emails as taken
    const takenEmails = ['demo@user.com', 'demo@owner.com', 'demo@admin.com', 'test@test.com'];
    
    if (takenEmails.includes(email)) {
      return {
        isValid: false,
        error: 'Email is already registered',
      };
    }

    return {
      isValid: true,
    };
  },

  // Check if restaurant name is available
  checkRestaurantNameAvailability: async (name) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const takenNames = ['Demo Restaurant', 'Test Restaurant', 'Sample Restaurant'];
    
    if (takenNames.includes(name)) {
      return {
        isValid: false,
        error: 'Restaurant name is already taken',
      };
    }

    return {
      isValid: true,
    };
  },
};

// Utility validation functions
export const isValid = {
  // Check if object has any validation errors
  form: (errors) => {
    return Object.keys(errors).length === 0;
  },

  // Check if specific field has error
  field: (errors, fieldName) => {
    return !errors[fieldName];
  },

  // Get error for specific field
  getError: (errors, fieldName) => {
    return errors[fieldName] || null;
  },
};

// Validation error formatter
export const formatValidationErrors = (errors) => {
  if (typeof errors === 'string') {
    return errors;
  }

  if (Array.isArray(errors)) {
    return errors.join(', ');
  }

  if (typeof errors === 'object') {
    return Object.values(errors).join(', ');
  }

  return ERROR_MESSAGES.VALIDATION_ERROR;
};

export default {
  validate,
  validationRules,
  formValidators,
  asyncValidators,
  isValid,
  formatValidationErrors,
};