const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const helmet = require('helmet');

dotenv.config();

const app = express();

// Security and middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "script-src": ["'self'", "'unsafe-inline'"],
      "script-src-attr": ["'unsafe-inline'"],
    },
  },
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const mongoUri = process.env.MONGODB_URI;
const isProduction = process.env.NODE_ENV === 'production';

let mongoMemoryServer = null;

const connectDB = async () => {
  console.log('Connecting to MongoDB...');
  const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  };

  try {
    // Try Atlas first (production and if configured)
    if (mongoUri && isProduction) {
      await mongoose.connect(mongoUri, { ...options, serverSelectionTimeoutMS: 8000 });
      console.log('Connected to MongoDB Atlas');
      return;
    }

    // Development mode - try Atlas with timeout
    if (mongoUri) {
      try {
        await mongoose.connect(mongoUri, { ...options, serverSelectionTimeoutMS: 5000 });
        console.log('Connected to MongoDB Atlas');
        return;
      } catch (atlasErr) {
        console.log('Atlas connection failed, trying in-memory database...');
      }
    }

    // Fallback to in-memory MongoDB for development
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoMemoryServer = await MongoMemoryServer.create();
    const mongoUrl = mongoMemoryServer.getUri();
    
    await mongoose.connect(mongoUrl, options);
    console.log('Connected to In-Memory MongoDB (Development Mode)');
    console.log('Note: Data will be lost when server restarts');

  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.error('ERROR: Could not connect to any database. Application cannot start.');
    process.exit(1);
  }
};

connectDB();

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', (req, res, next) => {
  if (req.method === 'POST') {
    console.log('[DEBUG] Incoming /api/products POST Request:', req.body);
  }
  next();
}, require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/wishlist', require('./routes/wishlist'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/reviews', require('./routes/reviews'));

// Serve static frontend files
const frontendPath = path.join(__dirname, '../frontend/pages');
const publicPath = path.join(__dirname, '../frontend/public');

app.use(express.static(publicPath));
app.use(express.static(frontendPath));

// SPA fallback - serve index.html for unmatched routes
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...');
  server.close(async () => {
    if (mongoMemoryServer) {
      await mongoMemoryServer.stop();
      console.log('In-memory MongoDB stopped');
    }
    process.exit(0);
  });
});
