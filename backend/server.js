const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Temporary root route before DB connection
app.get('/', (req, res) => {
  res.json({ message: "ZeroWaste Plate API is starting..." });
});

// Health check (always available)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'ZeroWaste Plate Backend is running' });
});

// Connect to MongoDB and start server
const startServer = async () => {
  const PORT = process.env.PORT || 5000;
  let dbConnected = false;

  try {
    console.log('\n[SERVER] Attempting MongoDB connection...');
    
    // Try primary connection (mongodb+srv://)
    if (process.env.MONGODB_URI) {
      try {
        console.log('[DB] Connecting to MongoDB Atlas (SRV)...');
        await mongoose.connect(process.env.MONGODB_URI, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
          connectTimeoutMS: 10000
        });
        console.log('✓ [DB] MongoDB connected successfully (mongodb+srv://)');
        dbConnected = true;
      } catch (srvError) {
        console.warn('⚠ [DB] MongoDB SRV connection failed:', srvError.message);
        console.log('[DB] Attempting fallback connection (mongodb://)...');
        
        // Try fallback connection (mongodb://)
        const fallbackUri = 'mongodb://localhost:27017/zerowaste-plate';
        try {
          await mongoose.connect(fallbackUri, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
            connectTimeoutMS: 10000
          });
          console.log('✓ [DB] MongoDB connected successfully (fallback - localhost)');
          dbConnected = true;
        } catch (localError) {
          console.warn('⚠ [DB] Local MongoDB connection also failed:', localError.message);
        }
      }
    } else {
      // No MONGODB_URI in env, try default local connection
      try {
        console.log('[DB] No MONGODB_URI found, trying localhost...');
        await mongoose.connect('mongodb://localhost:27017/zerowaste-plate', {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
          connectTimeoutMS: 10000
        });
        console.log('✓ [DB] MongoDB connected successfully (default local)');
        dbConnected = true;
      } catch (localError) {
        console.warn('⚠ [DB] Local MongoDB connection failed:', localError.message);
      }
    }

    // Register API routes AFTER database connection
    if (dbConnected) {
      console.log('[ROUTES] Registering API routes...');
      app.use('/api/auth', require('./routes/auth'));
      app.use('/api/donations', require('./routes/donations'));
      console.log('✓ [ROUTES] All routes registered');
    } else {
      console.warn('⚠ [WARNING] MongoDB not connected. Routes registered but database operations will fail.');
      // Still register routes but they may fail
      app.use('/api/auth', require('./routes/auth'));
      app.use('/api/donations', require('./routes/donations'));
    }

    // Register error handling AFTER all routes (important for ordering!)
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ message: 'Something went wrong!' });
    });

    // 404 handler - MUST be last
    app.use((req, res) => {
      res.status(404).json({ message: 'Route not found' });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`\n✓ [SERVER] Running on port ${PORT}`);
      if (dbConnected) {
        console.log('✓ [STATUS] Database connected and ready\n');
      } else {
        console.warn('⚠ [STATUS] Database NOT connected. Some features may not work.\n');
      }
    });
  } catch (error) {
    console.error('⚠ [ERROR] Unexpected error during startup:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;