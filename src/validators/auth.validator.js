/**
 * Authentication Validators
 * Validation schemas for authentication forms
 */

import * as yup from 'yup';

// Common validation rules
const passwordRules = yup
  .string()
  .min(8, 'Password must be at least 8 characters')
  .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[0-9]/, 'Password must contain at least one number')
  .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
  .required('Password is required');

const emailRules = yup
  .string()
  .email('Invalid email address')
  .required('Email is required');

// Login validation schema
export const loginSchema = yup.object().shape({
  email: emailRules,
  password: yup.string().required('Password is required'),
  rememberMe: yup.boolean(),
});

// Registration validation schema
export const registerSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters')
    .required('First name is required'),
  lastName: yup
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters')
    .required('Last name is required'),
  email: emailRules,
  password: passwordRules,
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
  acceptTerms: yup
    .boolean()
    .oneOf([true], 'You must accept the terms and conditions')
    .required('You must accept the terms and conditions'),
});

// Forgot password validation schema
export const forgotPasswordSchema = yup.object().shape({
  email: emailRules,
});

// Reset password validation schema
export const resetPasswordSchema = yup.object().shape({
  password: passwordRules,
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
  token: yup.string().required('Reset token is required'),
});

// Change password validation schema
export const changePasswordSchema = yup.object().shape({
  currentPassword: yup.string().required('Current password is required'),
  newPassword: passwordRules,
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm password is required'),
});

// Email verification schema
export const emailVerificationSchema = yup.object().shape({
  token: yup.string().required('Verification token is required'),
});

export default {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  emailVerificationSchema,
};

