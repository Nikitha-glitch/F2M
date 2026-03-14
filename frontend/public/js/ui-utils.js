/**
 * UI Utilities for Farm2Market
 * Handles loading states, notifications, validation, and common UI patterns
 * Location: frontend/public/js/ui-utils.js
 */

/**
 * Loading and UI State Management
 */
class LoadingManager {
  constructor() {
    this.loadingElements = new Map();
  }

  /**
   * Show loading state on button or element
   */
  showLoading(selector, text = 'Loading...') {
    const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!element) return;

    // Store original state
    this.loadingElements.set(element, {
      originalHTML: element.innerHTML,
      originalDisabled: element.disabled,
      originalClass: element.className
    });

    // Show loading state
    element.disabled = true;
    element.innerHTML = `<span class="spinner"></span> ${text}`;
    element.classList.add('loading');
  }

  /**
   * Hide loading state
   */
  hideLoading(selector) {
    const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!element) return;

    const state = this.loadingElements.get(element);
    if (state) {
      element.disabled = state.originalDisabled;
      element.innerHTML = state.originalHTML;
      element.className = state.originalClass;
      this.loadingElements.delete(element);
    }
  }

  /**
   * Show loading spinner overlay
   */
  showOverlay() {
    let overlay = document.getElementById('loading-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'loading-overlay';
      overlay.innerHTML = `
        <div class="spinner-container">
          <div class="spinner"></div>
          <p>Loading...</p>
        </div>
      `;
      document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
  }

  /**
   * Hide loading spinner overlay
   */
  hideOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
  }
}

/**
 * Notification System
 */
class NotificationManager {
  constructor() {
    this.toastContainer = this.ensureToastContainer();
  }

  /**
   * Ensure toast container exists
   */
  ensureToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  /**
   * Show toast notification
   */
  show(message, type = 'info', duration = 4000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">${this.getIcon(type)}</span>
        <span class="toast-message">${this.escapeHtml(message)}</span>
        <button class="toast-close">&times;</button>
      </div>
    `;

    this.toastContainer.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.removeToast(toast);
    });

    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(toast);
      }, duration);
    }

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    return toast;
  }

  /**
   * Show success notification
   */
  success(message, duration = 4000) {
    return this.show(message, 'success', duration);
  }

  /**
   * Show error notification
   */
  error(message, duration = 5000) {
    console.error('Error:', message);
    return this.show(message, 'error', duration);
  }

  /**
   * Show warning notification
   */
  warning(message, duration = 4000) {
    return this.show(message, 'warning', duration);
  }

  /**
   * Show info notification
   */
  info(message, duration = 3000) {
    return this.show(message, 'info', duration);
  }

  /**
   * Get icon for notification type
   */
  getIcon(type) {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '!',
      info: 'ℹ'
    };
    return icons[type] || 'ℹ';
  }

  /**
   * Remove toast
   */
  removeToast(toast) {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }

  /**
   * Escape HTML for security
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

/**
 * Modal Dialog Manager
 */
class ModalManager {
  /**
   * Show confirmation dialog
   */
  static confirm(title, message, onConfirm, onCancel) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.className = 'modal show';
      modal.innerHTML = `
        <div class="modal-content">
          <div class="modal-header">
            <h2>${this.escapeHtml(title)}</h2>
            <button class="modal-close">&times;</button>
          </div>
          <div class="modal-body">
            <p>${this.escapeHtml(message)}</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-cancel">Cancel</button>
            <button class="btn btn-primary btn-confirm">Confirm</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      const closeModal = () => {
        modal.remove();
        resolve(false);
      };

      modal.querySelector('.modal-close').addEventListener('click', closeModal);
      modal.querySelector('.btn-cancel').addEventListener('click', closeModal);

      modal.querySelector('.btn-confirm').addEventListener('click', () => {
        if (onConfirm) onConfirm();
        modal.remove();
        resolve(true);
      });

      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    });
  }

  /**
   * Escape HTML
   */
  static escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

/**
 * Form Validation
 */
class FormValidator {
  static rules = {
    required: (value) => {
      if (!value || (typeof value === 'string' && !value.trim())) {
        return 'This field is required';
      }
      return null;
    },

    email: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) return 'Email is required';
      if (!emailRegex.test(value)) return 'Please enter a valid email address';
      return null;
    },

    password: (value) => {
      if (!value) return 'Password is required';
      if (value.length < 8) return 'Password must be at least 8 characters';
      if (!/[A-Z]/.test(value)) return 'Password must contain uppercase letters';
      if (!/[a-z]/.test(value)) return 'Password must contain lowercase letters';
      if (!/[0-9]/.test(value)) return 'Password must contain numbers';
      if (!/[!@#$%^&*]/.test(value)) return 'Password must contain special characters (!@#$%^&*)';
      return null;
    },

    phone: (value) => {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!value) return 'Phone number is required';
      if (!phoneRegex.test(value)) return 'Please enter a valid 10-digit Indian phone number';
      return null;
    },

    minLength: (length) => (value) => {
      if (!value || value.length < length) {
        return `Minimum ${length} characters required`;
      }
      return null;
    },

    maxLength: (length) => (value) => {
      if (value && value.length > length) {
        return `Maximum ${length} characters allowed`;
      }
      return null;
    },

    number: (value) => {
      if (!value) return 'This field is required';
      if (isNaN(value)) return 'Please enter a valid number';
      return null;
    },

    match: (otherFieldSelector) => (value) => {
      const otherField = document.querySelector(otherFieldSelector);
      if (otherField && value !== otherField.value) {
        return 'Fields do not match';
      }
      return null;
    },

    url: (value) => {
      if (!value) return 'URL is required';
      try {
        new URL(value);
        return null;
      } catch {
        return 'Please enter a valid URL';
      }
    }
  };

  /**
   * Validate single field
   */
  static validateField(field, validationRules) {
    for (const rule of validationRules) {
      let error = null;
      
      if (typeof rule === 'function') {
        error = rule(field.value);
      } else if (typeof rule === 'string' && this.rules[rule]) {
        error = this.rules[rule](field.value);
      }

      if (error) return error;
    }
    return null;
  }

  /**
   * Display field error
   */
  static showFieldError(field, message) {
    field.classList.add('has-error');
    let errorElement = field.parentElement.querySelector('.error-message');
    
    if (!errorElement) {
      errorElement = document.createElement('small');
      errorElement.className = 'error-message';
      field.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  /**
   * Clear field error
   */
  static clearFieldError(field) {
    field.classList.remove('has-error');
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.style.display = 'none';
    }
  }
}

/**
 * Form State Management
 */
class FormStateManager {
  constructor(formSelector) {
    this.form = typeof formSelector === 'string' 
      ? document.querySelector(formSelector) 
      : formSelector;
    this.initialState = this.getFormData();
  }

  /**
   * Get all form data
   */
  getFormData() {
    const formData = new FormData(this.form);
    const data = {};
    for (let [key, value] of formData) {
      data[key] = value;
    }
    return data;
  }

  /**
   * Set form data
   */
  setFormData(data) {
    for (const [key, value] of Object.entries(data)) {
      const field = this.form.querySelector(`[name="${key}"]`);
      if (field) {
        if (field.type === 'checkbox') {
          field.checked = value;
        } else if (field.type === 'radio') {
          const radioField = this.form.querySelector(`[name="${key}"][value="${value}"]`);
          if (radioField) radioField.checked = true;
        } else {
          field.value = value;
        }
      }
    }
  }

  /**
   * Reset form to initial state
   */
  reset() {
    this.form.reset();
  }

  /**
   * Check if form has been modified
   */
  isDirty() {
    return JSON.stringify(this.getFormData()) !== JSON.stringify(this.initialState);
  }

  /**
   * Get dirty fields
   */
  getDirtyFields() {
    const currentData = this.getFormData();
    const dirtyFields = {};
    
    for (const [key, value] of Object.entries(currentData)) {
      if (value !== this.initialState[key]) {
        dirtyFields[key] = value;
      }
    }
    
    return dirtyFields;
  }
}

/**
 * Debounce helper for search/validation
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Format utilities
 */
class FormatUtils {
  /**
   * Format currency
   */
  static currency(amount, currency = 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency
    }).format(amount);
  }

  /**
   * Format date
   */
  static date(date, format = 'short') {
    const d = new Date(date);
    if (format === 'short') return d.toLocaleDateString('en-IN');
    if (format === 'long') return d.toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    if (format === 'time') return d.toLocaleTimeString('en-IN');
    return d.toLocaleString('en-IN');
  }

  /**
   * Format phone number
   */
  static phone(phone) {
    const p = String(phone).replace(/\D/g, '');
    return p.slice(0, 2) + ' ' + p.slice(2, 5) + ' ' + p.slice(5, 8) + ' ' + p.slice(8);
  }

  /**
   * Truncate text
   */
  static truncate(text, length = 50) {
    return text.length > length ? text.slice(0, length) + '...' : text;
  }

  /**
   * Format rating
   */
  static rating(rating) {
    return (Math.round(rating * 10) / 10).toFixed(1);
  }
}

/**
 * Initialize globally
 */
const loading = new LoadingManager();
const notify = new NotificationManager();
const modal = ModalManager;
const formatter = FormatUtils;

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LoadingManager,
    NotificationManager,
    ModalManager,
    FormValidator,
    FormStateManager,
    debounce,
    FormatUtils,
    loading,
    notify,
    modal,
    formatter
  };
}
