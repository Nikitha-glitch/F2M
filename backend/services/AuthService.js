/**
 * Authentication Service
 * Handles all user authentication logic
 * Separated from controllers for better testability and reusability
 */

const { User, VALID_CATEGORIES } = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { AppError, asyncHandler } = require('../utils/errorHandler');
const { validateSignup, validateLogin } = require('../utils/validator');
const { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../constants');

const JWT_SECRET = process.env.JWT_SECRET;

class AuthService {
  /**
   * Generate JWT token
   */
  static generateToken(userId, role) {
    return jwt.sign(
      { id: userId, role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  }

  /**
   * Hash password
   */
  static async hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Compare password with hash
   */
  static async comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
  }

  /**
   * Register new user (signup)
   */
  static async signup(signupData) {
    // Validate input
    const validated = validateSignup(signupData);

    // Check if user already exists
    const existingUser = await User.findOne({ contact: validated.contact });
    if (existingUser) {
      throw new AppError(ERROR_MESSAGES.USER_EXISTS, HTTP_STATUS.CONFLICT);
    }

    // Hash password
    const hashedPassword = await this.hashPassword(validated.password);

    // Create user
    const userData = {
      name: validated.name,
      contact: validated.contact,
      password: hashedPassword,
      role: validated.role,
      categories: validated.categories,
      address: signupData.address || '',
      pincode: signupData.pincode || '',
      landmark: signupData.landmark || ''
    };

    const user = await User.create(userData);

    // Generate token
    const token = this.generateToken(user._id, user.role);

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        contact: user.contact,
        role: user.role,
        categories: user.categories || []
      }
    };
  }

  /**
   * Login user
   */
  static async login(loginData) {
    // Validate input
    const validated = validateLogin(loginData);

    // Find user
    const user = await User.findOne({ contact: validated.contact });
    if (!user) {
      throw new AppError(ERROR_MESSAGES.INVALID_CREDENTIALS, HTTP_STATUS.BAD_REQUEST);
    }

    // Verify password
    const isPasswordValid = await this.comparePassword(validated.password, user.password);
    if (!isPasswordValid) {
      throw new AppError(ERROR_MESSAGES.INVALID_CREDENTIALS, HTTP_STATUS.BAD_REQUEST);
    }

    // Generate token
    const token = this.generateToken(user._id, user.role);

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        contact: user.contact,
        role: user.role,
        categories: user.categories || []
      }
    };
  }

  /**
   * Get user by ID
   */
  static async getUserById(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    return user;
  }

  /**
   * Get all valid categories
   */
  static getCategories() {
    return VALID_CATEGORIES;
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new AppError('Invalid token', HTTP_STATUS.UNAUTHORIZED);
    }
  }
}

module.exports = AuthService;
