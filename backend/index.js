// const express = require('express');
// const mongoose = require('mongoose');
// const connectDB = require('./config/database');
// const cors = require('cors');
// const http = require('http');
// const path = require('path');
// require('dotenv').config();

// // Import routes
// const Auth = require('./routes/auth');
// const Restaurants = require('./routes/restaurants');
// const Food = require('./routes/foods');
// const Orders = require('./routes/orders');
// const User = require('./routes/users');

// const app = express();
// const server = http.createServer(app);

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // Database connection
// connectDB();

// // Create demo users
// const createDemoUsers = async () => {
//   try {
//     const User = require('./models/User');
    
//     const demoUsers = [
//       {
//         name: 'Demo User',
//         email: 'demo@user.com',
//         password: '123456',
//         phone: '9876543210',
//         role: 'user',
//         isVerified: true
//       },
//       {
//         name: 'Demo Restaurant Owner',
//         email: 'demo@owner.com',
//         password: '123456',
//         phone: '9876543211',
//         role: 'restaurant_owner',
//         isVerified: true
//       },
//       {
//         name: 'Demo Admin',
//         email: 'demo@admin.com',
//         password: '123456',
//         phone: '9876543212',
//         role: 'admin',
//         isVerified: true
//       }
//     ];

//     for (const userData of demoUsers) {
//       const existingUser = await User.findOne({ email: userData.email });
//       if (!existingUser) {
//         await User.create(userData);
//         console.log(`✅ Demo user created: ${userData.email}`);
//       }
//     }
//   } catch (error) {
//     console.error('Error creating demo users:', error);
//   }
// };

// // Create demo users when database connects
// mongoose.connection.once('open', () => {
//   console.log('🗄️ MongoDB Connected');
//   createDemoUsers();
// });

// // Routes
// app.use('/api/auth', Auth);
// app.use('/api/restaurants', Restaurants);
// app.use('/api/foods', Food);
// app.use('/api/orders', Orders);
// app.use('/api/users', User);

// // Health check route
// app.get('/api/health', (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: 'Server is running',
//     timestamp: new Date().toISOString()
//   });
// });

// // Demo users creation endpoint
// app.post('/api/create-demo-users', async (req, res) => {
//   try {
//     await createDemoUsers();
//     res.json({ success: true, message: 'Demo users created successfully' });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error('Error:', err.stack);
//   res.status(500).json({
//     success: false,
//     message: 'Something went wrong!'
//   });
// });

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found"
//   });
// });

// const PORT = process.env.PORT || 5000;

// server.listen(PORT, () => {
//   console.log(`
//     🚀 Server running on port ${PORT}
//     📍 Environment: ${process.env.NODE_ENV || 'development'}
//   `);
// });



const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const cors = require('cors');
const http = require('http');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Import routes
const Auth = require('./routes/auth');
const Restaurants = require('./routes/restaurants');
const Food = require('./routes/foods');
const Orders = require('./routes/orders');
const User = require('./routes/users');

const app = express();
const server = http.createServer(app);

// Create uploads directories if they don't exist
const createUploadsDirs = () => {
  const uploadsDirs = [
    'uploads',
    'uploads/restaurants',
    'uploads/foods',
    'uploads/users'
  ];

  uploadsDirs.forEach(dir => {
    const fullPath = path.join(__dirname, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`✅ Created directory: ${fullPath}`);
    }
  });
};

// Create directories on startup
createUploadsDirs();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files - यह बहुत important है
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: '1d',
  etag: true,
  setHeaders: (res, path) => {
    res.set('Access-Control-Allow-Origin', '*');
  }
}));

// Log static file requests
app.use('/uploads', (req, res, next) => {
  console.log(`📁 Static file request: ${req.url}`);
  next();
});

// Database connection
connectDB();

// Create demo users
const createDemoUsers = async () => {
  try {
    const User = require('./models/User');
    
    const demoUsers = [
      {
        name: 'Demo User',
        email: 'demo@user.com',
        password: '123456',
        phone: '9876543210',
        role: 'user',
        isVerified: true
      },
      {
        name: 'Demo Restaurant Owner',
        email: 'demo@owner.com',
        password: '123456',
        phone: '9876543211',
        role: 'restaurant_owner',
        isVerified: true
      },
      {
        name: 'Demo Admin',
        email: 'demo@admin.com',
        password: '123456',
        phone: '9876543212',
        role: 'admin',
        isVerified: true
      }
    ];

    for (const userData of demoUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        await User.create(userData);
        console.log(`✅ Demo user created: ${userData.email}`);
      }
    }
  } catch (error) {
    console.error('Error creating demo users:', error);
  }
};

// Create demo users when database connects
mongoose.connection.once('open', () => {
  console.log('🗄️ MongoDB Connected');
  createDemoUsers();
});

// Routes
app.use('/api/auth', Auth);
app.use('/api/restaurants', Restaurants);
app.use('/api/foods', Food);
app.use('/api/orders', Orders);
app.use('/api/users', User);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Uploads test route
app.get('/api/uploads-test', (req, res) => {
  const uploadsInfo = {
    directories: {
      uploads: fs.existsSync(path.join(__dirname, 'uploads')),
      restaurants: fs.existsSync(path.join(__dirname, 'uploads', 'restaurants')),
      foods: fs.existsSync(path.join(__dirname, 'uploads', 'foods')),
      users: fs.existsSync(path.join(__dirname, 'uploads', 'users'))
    },
    files: {
      restaurants: fs.existsSync(path.join(__dirname, 'uploads', 'restaurants')) ? 
        fs.readdirSync(path.join(__dirname, 'uploads', 'restaurants')) : []
    },
    paths: {
      uploads: path.join(__dirname, 'uploads'),
      restaurants: path.join(__dirname, 'uploads', 'restaurants')
    }
  };
  
  res.json(uploadsInfo);
});

// Demo users creation endpoint
app.post('/api/create-demo-users', async (req, res) => {
  try {
    await createDemoUsers();
    res.json({ success: true, message: 'Demo users created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`
    🚀 Server running on port ${PORT}
    📍 Environment: ${process.env.NODE_ENV || 'development'}
    📁 Uploads directory: ${path.join(__dirname, 'uploads')}
  `);
});