const Joi = require('joi');
const { validate } = require('./validationMiddleware');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(60).required().messages({
    'string.min': 'Name must be at least 2 characters',
    'any.required': 'Name is required',
  }),
  email: Joi.string().email({ tlds: { allow: false } }).required().messages({
    'string.email': 'Enter a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters',
    'any.required': 'Password is required',
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  password: Joi.string().required(),
});

const validateRegister = validate(registerSchema);
const validateLogin = validate(loginSchema);

module.exports = { validateRegister, validateLogin };
