/**
 * Input Validation Utilities
 * Provides reusable validation functions with centralized rules
 */

const { VALIDATION_RULES, PRODUCT_CATEGORIES, ERROR_MESSAGES } = require('../constants');
const { AppError } = require('./errorHandler');

/**
 * Validate email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone/contact
 */
const isValidContact = (contact) => {
  const contactStr = String(contact);
  return contactStr.length >= VALIDATION_RULES.CONTACT_MIN_LENGTH &&
         contactStr.length <= VALIDATION_RULES.CONTACT_MAX_LENGTH &&
         /^\d+$/.test(contactStr); // Only digits
};

/**
 * Validate password strength
 */
const isValidPassword = (password) => {
  if (!password) return false;
  if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) return false;
  if (password.length > VALIDATION_RULES.PASSWORD_MAX_LENGTH) return false;
  return true;
};

/**
 * Validate product quantity
 */
const isValidQuantity = (quantity) => {
  const num = Number(quantity);
  return !isNaN(num) && 
         num >= VALIDATION_RULES.QUANTITY_MIN &&
         num <= Number.MAX_SAFE_INTEGER;
};

/**
 * Validate product price
 */
const isValidPrice = (price) => {
  const num = Number(price);
  return !isNaN(num) && 
         num >= VALIDATION_RULES.PRICE_MIN &&
         num <= VALIDATION_RULES.PRICE_MAX;
};

/**
 * Validate user name
 */
const isValidName = (name) => {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length >= VALIDATION_RULES.NAME_MIN_LENGTH &&
         trimmed.length <= VALIDATION_RULES.NAME_MAX_LENGTH;
};

/**
 * Sanitize input - Remove dangerous characters
 */
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>\"']/g, '') // Remove HTML/script tags
    .slice(0, 1000); // Limit length
};

/**
 * Validate product category
 */
const isValidCategory = (category) => {
  return PRODUCT_CATEGORIES.includes(category);
};

/**
 * Comprehensive validation schema for signup
 */
const validateSignup = (data) => {
  const { name, contact, password, role, categories } = data;

  // Required fields
  if (!name) throw new AppError('Name is required', 400);
  if (!contact) throw new AppError('Contact is required', 400);
  if (!password) throw new AppError('Password is required', 400);
  if (!role) throw new AppError('Role is required', 400);

  // Validate fields
  if (!isValidName(name)) {
    throw new AppError(`Name must be between ${VALIDATION_RULES.NAME_MIN_LENGTH}-${VALIDATION_RULES.NAME_MAX_LENGTH} characters`, 400);
  }

  if (!isValidContact(contact)) {
    throw new AppError('Contact must be a valid phone number (10-15 digits)', 400);
  }

  if (!isValidPassword(password)) {
    throw new AppError(`Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters`, 400);
  }

  if (role === 'farmer') {
    if (!Array.isArray(categories) || categories.length === 0) {
      throw new AppError('Farmers must select at least one category', 400);
    }
    
    const invalidCategories = categories.filter(cat => !isValidCategory(cat));
    if (invalidCategories.length > 0) {
      throw new AppError(`Invalid categories: ${invalidCategories.join(', ')}`, 400);
    }
  }

  return {
    name: sanitizeInput(name),
    contact: sanitizeInput(contact),
    password,
    role,
    categories: role === 'farmer' ? categories : []
  };
};

/**
 * Comprehensive validation schema for product creation
 */
const validateProduct = (data) => {
  const { name, category, quantity, pricePerKg, description } = data;

  if (!name) throw new AppError('Product name is required', 400);
  if (!category) throw new AppError('Category is required', 400);
  if (quantity === undefined || quantity === null) throw new AppError('Quantity is required', 400);
  if (pricePerKg === undefined || pricePerKg === null) throw new AppError('Price is required', 400);

  if (!isValidCategory(category)) {
    throw new AppError('Invalid category', 400);
  }

  if (!isValidQuantity(quantity)) {
    throw new AppError(`Quantity must be a positive number (min: ${VALIDATION_RULES.QUANTITY_MIN})`, 400);
  }

  if (!isValidPrice(pricePerKg)) {
    throw new AppError(`Price must be between ${VALIDATION_RULES.PRICE_MIN}-${VALIDATION_RULES.PRICE_MAX}`, 400);
  }

  return {
    name: sanitizeInput(name),
    category,
    quantity: Number(quantity),
    pricePerKg: Number(pricePerKg),
    description: description ? sanitizeInput(description) : ''
  };
};

/**
 * Validate login
 */
const validateLogin = (data) => {
  const { contact, password } = data;

  if (!contact) throw new AppError('Contact is required', 400);
  if (!password) throw new AppError('Password is required', 400);

  return {
    contact: sanitizeInput(contact),
    password
  };
};

module.exports = {
  // Individual validators
  isValidEmail,
  isValidContact,
  isValidPassword,
  isValidQuantity,
  isValidPrice,
  isValidName,
  isValidCategory,
  sanitizeInput,

  // Schema validators
  validateSignup,
  validateProduct,
  validateLogin
};
