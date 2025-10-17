/**
 * Common Validators
 * Reusable validation schemas and helpers
 */

import * as yup from 'yup';

// Common field validations
export const commonValidators = {
    email: yup
        .string()
        .email('Invalid email address')
        .required('Email is required'),

    password: yup
        .string()
        .min(8, 'Password must be at least 8 characters')
        .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
        .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .matches(/[0-9]/, 'Password must contain at least one number')
        .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
        .required('Password is required'),

    phone: yup
        .string()
        .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, 'Invalid phone number'),

    url: yup
        .string()
        .url('Invalid URL'),

    requiredString: (fieldName = 'This field') =>
        yup.string().required(`${fieldName} is required`),

    optionalString: (min = 0, max = 255) =>
        yup.string().min(min).max(max).nullable(),

    requiredNumber: (fieldName = 'This field') =>
        yup.number().required(`${fieldName} is required`),

    optionalNumber: (min, max) => {
        let schema = yup.number().nullable();
        if (min !== undefined) schema = schema.min(min);
        if (max !== undefined) schema = schema.max(max);
        return schema;
    },
};

// Contact form validation
export const contactFormSchema = yup.object().shape({
    name: yup
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must not exceed 100 characters')
        .required('Name is required'),
    email: commonValidators.email,
    subject: yup
        .string()
        .min(5, 'Subject must be at least 5 characters')
        .max(200, 'Subject must not exceed 200 characters')
        .required('Subject is required'),
    message: yup
        .string()
        .min(10, 'Message must be at least 10 characters')
        .max(1000, 'Message must not exceed 1000 characters')
        .required('Message is required'),
});

// Search form validation
export const searchSchema = yup.object().shape({
    query: yup
        .string()
        .min(2, 'Search query must be at least 2 characters')
        .max(100, 'Search query must not exceed 100 characters')
        .required('Search query is required'),
    filters: yup.object().nullable(),
});

/**
 * Validate data against schema
 * @param {Object} schema - Yup validation schema
 * @param {Object} data - Data to validate
 * @returns {Promise<{valid: boolean, errors: Object}>}
 */
export const validateData = async (schema, data) => {
    try {
        await schema.validate(data, { abortEarly: false });
        return { valid: true, errors: {} };
    } catch (error) {
        const errors = {};
        error.inner.forEach((err) => {
            errors[err.path] = err.message;
        });
        return { valid: false, errors };
    }
};

/**
 * Validate single field
 * @param {Object} schema - Yup validation schema
 * @param {string} field - Field name
 * @param {*} value - Field value
 * @returns {Promise<{valid: boolean, error: string}>}
 */
export const validateField = async (schema, field, value) => {
    try {
        await schema.validateAt(field, { [field]: value });
        return { valid: true, error: null };
    } catch (error) {
        return { valid: false, error: error.message };
    }
};

export default {
    commonValidators,
    contactFormSchema,
    searchSchema,
    validateData,
    validateField,
};

