/**
 * Validate email format
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Validate password strength
 * Returns { isValid, errors[] }
 */
export const validatePassword = (password) => {
  const errors = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Validate required field
 */
export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

/**
 * Validate phone number
 */
export const validatePhone = (phone) => {
  const re = /^\+?[\d\s\-()]{10,}$/;
  return re.test(phone);
};

/**
 * Validate a complete form
 * @param {Object} values - Form values
 * @param {Object} rules - Validation rules { fieldName: [validatorFn, ...] }
 * @returns {Object} errors - { fieldName: errorMessage }
 */
export const validateForm = (values, rules) => {
  const errors = {};

  for (const [field, validators] of Object.entries(rules)) {
    for (const validator of validators) {
      const error = validator(values[field], field);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }

  return errors;
};
