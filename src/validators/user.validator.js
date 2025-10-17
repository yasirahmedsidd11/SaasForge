/**
 * User Validators
 * Validation schemas for user management
 */

import * as yup from 'yup';

// User profile validation schema
export const userProfileSchema = yup.object().shape({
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
  email: yup
    .string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: yup
    .string()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, 'Invalid phone number')
    .nullable(),
  bio: yup
    .string()
    .max(500, 'Bio must not exceed 500 characters')
    .nullable(),
  avatar: yup
    .string()
    .url('Invalid URL')
    .nullable(),
  dateOfBirth: yup
    .date()
    .max(new Date(), 'Date of birth cannot be in the future')
    .nullable(),
});

// User creation validation schema (admin)
export const createUserSchema = yup.object().shape({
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
  email: yup
    .string()
    .email('Invalid email address')
    .required('Email is required'),
  role: yup
    .string()
    .oneOf(['admin', 'manager', 'user'], 'Invalid role')
    .required('Role is required'),
  status: yup
    .string()
    .oneOf(['active', 'inactive', 'suspended'], 'Invalid status')
    .required('Status is required'),
});

// User update validation schema
export const updateUserSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  lastName: yup
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters'),
  email: yup
    .string()
    .email('Invalid email address'),
  phone: yup
    .string()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, 'Invalid phone number')
    .nullable(),
  role: yup
    .string()
    .oneOf(['admin', 'manager', 'user'], 'Invalid role'),
  status: yup
    .string()
    .oneOf(['active', 'inactive', 'suspended'], 'Invalid status'),
});

// User preferences validation schema
export const userPreferencesSchema = yup.object().shape({
  language: yup
    .string()
    .oneOf(['en', 'es', 'fr', 'de'], 'Invalid language')
    .required('Language is required'),
  theme: yup
    .string()
    .oneOf(['light', 'dark', 'auto'], 'Invalid theme')
    .required('Theme is required'),
  notifications: yup.object().shape({
    email: yup.boolean().required(),
    push: yup.boolean().required(),
    inApp: yup.boolean().required(),
  }),
  timezone: yup
    .string()
    .required('Timezone is required'),
});

export default {
  userProfileSchema,
  createUserSchema,
  updateUserSchema,
  userPreferencesSchema,
};

