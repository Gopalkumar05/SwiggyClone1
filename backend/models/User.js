
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^[6-9]\d{9}$/, 'Please enter a valid phone number']
  },
  addresses: [{
    type: {
      type: String,
      enum: ['home', 'work', 'other'],
      default: 'home'
    },
    address: {
      type: String,
      required: true,
      maxlength: [200, 'Address cannot be more than 200 characters']
    },
    landmark: {
      type: String,
      maxlength: [100, 'Landmark cannot be more than 100 characters']
    },
    city: {
      type: String,
      required: true,
      maxlength: [50, 'City cannot be more than 50 characters']
    },
    state: {
      type: String,
      required: true,
      maxlength: [50, 'State cannot be more than 50 characters']
    },
    pincode: {
      type: String,
      required: true,
      match: [/^\d{6}$/, 'Please enter a valid pincode']
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  }],
  favorites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant'
  }],
  role: {
    type: String,
    enum: ['user', 'restaurant_owner', 'admin', 'delivery_person'],
    default: 'user'
  },
  avatar: {
    public_id: String,
    url: String
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
  preferences: {
    notifications: {
      type: Boolean,
      default: true
    },
    newsletter: {
      type: Boolean,
      default: false
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    }
  }
}, {
  timestamps: true
});

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });

// ------------------------------------------------------------
// Pre-save middleware to hash password  (FIXED)
// ------------------------------------------------------------
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// ------------------------------------------------------------
// Pre-save middleware to normalize addresses (FIXED)
// ------------------------------------------------------------
userSchema.pre('save', async function () {
  if (this.isModified('addresses') && this.addresses && this.addresses.length > 0) {
    const defaultAddresses = this.addresses.filter(addr => addr.isDefault);

    // Allow only 1 default address
    if (defaultAddresses.length > 1) {
      let foundFirst = false;
      this.addresses.forEach(addr => {
        if (addr.isDefault) {
          if (!foundFirst) {
            foundFirst = true;
          } else {
            addr.isDefault = false;
          }
        }
      });
    }

    // Ensure at least one default
    const hasDefault = this.addresses.some(addr => addr.isDefault);
    if (!hasDefault && this.addresses.length > 0) {
      this.addresses[0].isDefault = true;
    }
  }
});

// ------------------------------------------------------------
// Instance methods
// ------------------------------------------------------------

// Compare password
userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// Check role
userSchema.methods.hasRole = function (role) {
  return this.role === role;
};

// Add new address
userSchema.methods.addAddress = function (addressData) {
  const newAddress = {
    ...addressData,
    _id: new mongoose.Types.ObjectId()
  };

  if (this.addresses.length === 0 || addressData.isDefault) {
    newAddress.isDefault = true;
    this.addresses.forEach(addr => addr.isDefault = false);
  }

  this.addresses.push(newAddress);
  return this.save();
};

// Change default address
userSchema.methods.setDefaultAddress = function (addressId) {
  this.addresses.forEach(addr => {
    addr.isDefault = addr._id.toString() === addressId.toString();
  });
  return this.save();
};

// Remove address
userSchema.methods.removeAddress = function (addressId) {
  const index = this.addresses.findIndex(
    addr => addr._id.toString() === addressId.toString()
  );

  if (index === -1) throw new Error('Address not found');

  const wasDefault = this.addresses[index].isDefault;
  this.addresses.splice(index, 1);

  if (wasDefault && this.addresses.length > 0) {
    this.addresses[0].isDefault = true;
  }

  return this.save();
};

// ------------------------------------------------------------
// Static methods
// ------------------------------------------------------------
userSchema.statics.findByEmail = function (email) {
  return this.findOne({ email: email.toLowerCase() });
};

// ------------------------------------------------------------
// Virtuals
// ------------------------------------------------------------
userSchema.virtual('formattedInfo').get(function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    avatar: this.avatar,
    isVerified: this.isVerified,
    addresses: this.addresses,
    preferences: this.preferences,
    createdAt: this.createdAt
  };
});

// Cleanup JSON output
userSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.password;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('User', userSchema);



