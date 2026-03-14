const AuthService = require('../services/AuthService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../constants');

/**
 * Signup controller
 * Delegates to AuthService for business logic
 */
exports.signup = async (req, res) => {
  try {
    const result = await AuthService.signup(req.body);

    return res.status(HTTP_STATUS.CREATED).json({
      message: SUCCESS_MESSAGES.SIGNUP_SUCCESS,
      ...result
    });
  } catch (err) {
    console.error('Signup error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Login controller
 * Delegates to AuthService for business logic
 */
exports.login = async (req, res) => {
  try {
    const result = await AuthService.login(req.body);

    return res.status(HTTP_STATUS.OK).json({
      message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
      ...result
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get valid categories
 */
exports.getCategories = async (req, res) => {
  try {
    const categories = AuthService.getCategories();
    
    return res.status(HTTP_STATUS.OK).json({
      categories,
      count: categories.length
    });
  } catch (err) {
    console.error('Get categories error:', err);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

