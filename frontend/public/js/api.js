/**
 * API Client for Farm2Market Frontend
 * Handles all API communications with standardized error handling and token management
 * Location: frontend/public/js/api.js
 */

class APIClient {
  constructor() {
    this.baseURL = this.getBaseURL();
    this.token = null;
    this.user = null;
    this.initializeFromStorage();
  }

  /**
   * Determine base URL based on environment
   */
  getBaseURL() {
    if (typeof window !== 'undefined') {
      // Browser environment
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return 'http://localhost:5000/api';
      }
    }
    // Production - relative to same domain
    return '/api';
  }

  /**
   * Initialize from localStorage
   */
  initializeFromStorage() {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedToken) this.token = storedToken;
      if (storedUser) this.user = JSON.parse(storedUser);
    } catch (error) {
      console.error('Error initializing from storage:', error);
    }
  }

  /**
   * Generic fetch wrapper with error handling
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    // Add authorization token if available
    if (this.token && !options.skipAuth) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      // Check for token expiration
      if (response.status === 401) {
        this.clearAuth();
        window.location.href = '/pages/index.html';
        throw new Error('Session expired. Please login again.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new APIError(
          data.message || `HTTP ${response.status}`,
          response.status,
          data
        );
      }

      return data;
    } catch (error) {
      if (error instanceof APIError) throw error;
      throw new APIError(error.message || 'Network error', 0, error);
    }
  }

  /**
   * GET request
   */
  async get(endpoint, options = {}) {
    return this.request(endpoint, {
      method: 'GET',
      ...options
    });
  }

  /**
   * POST request
   */
  async post(endpoint, body = {}, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      ...options
    });
  }

  /**
   * PUT request
   */
  async put(endpoint, body = {}, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
      ...options
    });
  }

  /**
   * DELETE request
   */
  async delete(endpoint, options = {}) {
    return this.request(endpoint, {
      method: 'DELETE',
      ...options
    });
  }

  /* ==================== AUTHENTICATION ==================== */

  /**
   * Sign up new user
   */
  async signup(userData) {
    const response = await this.post('/auth/signup', userData, { skipAuth: true });
    if (response.token) {
      this.setAuth(response.token, response.user);
    }
    return response;
  }

  /**
   * Login user
   */
  async login(email, password) {
    const response = await this.post('/auth/login', { email, password }, { skipAuth: true });
    if (response.token) {
      this.setAuth(response.token, response.user);
    }
    return response;
  }

  /**
   * Set authentication
   */
  setAuth(token, user) {
    this.token = token;
    this.user = user;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  /**
   * Clear authentication
   */
  clearAuth() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  /**
   * Logout user
   */
  async logout() {
    this.clearAuth();
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    return this.user;
  }

  /**
   * Check if authenticated
   */
  isAuthenticated() {
    return !!this.token && !!this.user;
  }

  /**
   * Get product categories
   */
  async getCategories() {
    return this.get('/auth/categories', { skipAuth: true });
  }

  /* ==================== PRODUCTS ==================== */

  /**
   * Get all products with filters
   */
  async getProducts(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/products${queryString ? '?' + queryString : ''}`;
    return this.get(endpoint, { skipAuth: true });
  }

  /**
   * Get single product
   */
  async getProduct(productId) {
    return this.get(`/products/${productId}`, { skipAuth: true });
  }

  /**
   * Search products
   */
  async searchProducts(query, filters = {}) {
    return this.getProducts({
      search: query,
      ...filters
    });
  }

  /**
   * Get farmer's products
   */
  async getFarmerProducts(farmerId, filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/products/farmer/${farmerId}${queryString ? '?' + queryString : ''}`;
    return this.get(endpoint, { skipAuth: true });
  }

  /**
   * Create product (Farmer only)
   */
  async createProduct(productData) {
    return this.post('/products', productData);
  }

  /**
   * Update product (Farmer only)
   */
  async updateProduct(productId, productData) {
    return this.put(`/products/${productId}`, productData);
  }

  /**
   * Delete product (Farmer only)
   */
  async deleteProduct(productId) {
    return this.delete(`/products/${productId}`);
  }

  /* ==================== CART ==================== */

  /**
   * Get cart
   */
  async getCart() {
    return this.get('/cart');
  }

  /**
   * Add to cart
   */
  async addToCart(productId, quantity = 1) {
    return this.post('/cart/add', { productId, quantity });
  }

  /**
   * Update cart item
   */
  async updateCartItem(productId, quantity) {
    return this.put('/cart/update', { productId, quantity });
  }

  /**
   * Remove from cart
   */
  async removeFromCart(productId) {
    return this.delete(`/cart/remove/${productId}`);
  }

  /**
   * Clear cart
   */
  async clearCart() {
    return this.post('/cart/clear');
  }

  /* ==================== ORDERS ==================== */

  /**
   * Create order (Razorpay integration)
   */
  async createOrder(orderData) {
    return this.post('/orders', orderData);
  }

  /**
   * Verify payment
   */
  async verifyPayment(paymentData) {
    return this.post('/orders/verify-payment', paymentData);
  }

  /**
   * Get orders (Supermarket - own orders)
   */
  async getOrders(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/orders${queryString ? '?' + queryString : ''}`;
    return this.get(endpoint);
  }

  /**
   * Get order details
   */
  async getOrderDetails(orderId) {
    return this.get(`/orders/${orderId}`);
  }

  /**
   * Update order status (Farmer/Admin only)
   */
  async updateOrderStatus(orderId, status) {
    return this.put(`/orders/${orderId}/status`, { status });
  }

  /* ==================== REVIEWS ==================== */

  /**
   * Add review
   */
  async addReview(productId, reviewData) {
    return this.post(`/reviews/product/${productId}`, reviewData);
  }

  /**
   * Get product reviews
   */
  async getProductReviews(productId) {
    return this.get(`/reviews/product/${productId}`, { skipAuth: true });
  }

  /**
   * Get farmer reviews
   */
  async getFarmerReviews(farmerId) {
    return this.get(`/reviews/farmer/${farmerId}`, { skipAuth: true });
  }

  /* ==================== WISHLIST ==================== */

  /**
   * Get wishlist
   */
  async getWishlist() {
    return this.get('/wishlist');
  }

  /**
   * Add to wishlist
   */
  async addToWishlist(productId) {
    return this.post('/wishlist', { productId });
  }

  /**
   * Remove from wishlist
   */
  async removeFromWishlist(productId) {
    return this.delete(`/wishlist/${productId}`);
  }

  /* ==================== ADMIN ==================== */

  /**
   * Get all users (Admin only)
   */
  async getUsers(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/admin/users${queryString ? '?' + queryString : ''}`;
    return this.get(endpoint);
  }

  /**
   * Get user details
   */
  async getUserDetails(userId) {
    return this.get(`/admin/users/${userId}`);
  }

  /**
   * Suspend user
   */
  async suspendUser(userId) {
    return this.post(`/admin/suspend/${userId}`);
  }

  /**
   * Resume user
   */
  async resumeUser(userId) {
    return this.post(`/admin/resume/${userId}`);
  }

  /**
   * Get all orders (Admin only)
   */
  async getAllOrders(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/admin/orders${queryString ? '?' + queryString : ''}`;
    return this.get(endpoint);
  }

  /**
   * Get admin stats
   */
  async getAdminStats() {
    return this.get('/admin/stats');
  }

  /**
   * Get admin dashboard
   */
  async getAdminDashboard() {
    return this.get('/admin/dashboard');
  }

  /* ==================== ANALYTICS ==================== */

  /**
   * Get farmer analytics
   */
  async getFarmerAnalytics(dateRange = 'month') {
    return this.get(`/analytics/farmer?range=${dateRange}`);
  }

  /**
   * Get admin analytics
   */
  async getAdminAnalytics(dateRange = 'month') {
    return this.get(`/analytics/admin?range=${dateRange}`);
  }

  /**
   * Get transaction analytics
   */
  async getTransactionAnalytics(dateRange = 'month') {
    return this.get(`/analytics/transactions?range=${dateRange}`);
  }
}

/**
 * Custom API Error class
 */
class APIError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Global API client instance
 */
const api = new APIClient();

// Export for Node.js environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { APIClient, APIError, api };
}
