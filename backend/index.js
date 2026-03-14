const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const helmet = require('helmet');

// Load environment variables from .env file - must be before anything else
dotenv.config({ path: path.join(__dirname, '.env') });

// Verify JWT_SECRET is loaded
if (!process.env.JWT_SECRET) {
  console.error('⚠️  WARNING: JWT_SECRET not found in .env');
  console.error('Using development default: ZBUkFiRnSsRBLOB0veCl8ZSvfVwkseNe');
  process.env.JWT_SECRET = 'ZBUkFiRnSsRBLOB0veCl8ZSvfVwkseNe';
}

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

// Request logging for debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});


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
    // If a MongoDB URI is provided, always try to connect to it (Atlas or any hosted DB)
    if (mongoUri) {
      await mongoose.connect(mongoUri, { ...options, serverSelectionTimeoutMS: 10000 });
      console.log('Connected to MongoDB (Atlas/Remote)');
      return;
    }

    // No URI provided — instruct user to set MONGODB_URI and exit
    console.error('No MONGODB_URI found in environment. Please set MONGODB_URI in your .env with a valid MongoDB Atlas connection string.');
    console.error('Example: mongodb+srv://<username>:<password>@cluster0.abcdef.mongodb.net/<dbname>?retryWrites=true&w=majority');
    process.exit(1);

  } catch (err) {
    console.error('MongoDB connection error:', err.message);

    // Provide actionable guidance for common Atlas issues and exit (no in-memory fallback)
    console.error('\nPossible causes:');
    console.error('- Incorrect username or password in the URI');
    console.error('- The Atlas database user does not exist or has no access to the requested database');
    console.error('- IP access list blocks your current IP (add 0.0.0.0/0 for development)');
    console.error('- Your connection string is missing the database name or required query params');

    console.error('\nWhat to do:');
    console.error('- Verify the user and password in your MONGODB_URI');
    console.error('- In Atlas -> Network Access, add your IP (or 0.0.0.0/0 temporarily)');
    console.error('- In Atlas -> Database Access, ensure the user exists and has proper roles');
    console.error('- Use a connection string like:');
    console.error('  mongodb+srv://<username>:<password>@cluster0.abcdef.mongodb.net/<dbname>?retryWrites=true&w=majority');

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

app.use('/public', express.static(publicPath));
app.use('/pages', express.static(frontendPath));
app.use(express.static(publicPath)); // Fallback
app.use(express.static(frontendPath)); // Fallback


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
