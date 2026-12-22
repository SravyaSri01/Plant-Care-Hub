const Joi = require('joi');

// Generic validation middleware factory
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property], { abortEarly: false });
    if (!error) return next();

    const errors = error.details.map((d) => d.message);
    res.status(422).json({ success: false, message: 'Validation failed', errors });
  };
};

// Plant validation schema
const plantSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  species: Joi.string().min(1).max(100).required(),
  waterLevel: Joi.number().min(0).max(100).required(),
  sunlight: Joi.number().min(0).max(100).required(),
  imageUrl: Joi.string().uri().optional().allow('', null),
  notes: Joi.string().max(500).optional().allow('', null),
});

// Health update schema
const healthUpdateSchema = Joi.object({
  waterLevel: Joi.number().min(0).max(100).required(),
  sunlight: Joi.number().min(0).max(100).required(),
});

module.exports = { validate, plantSchema, healthUpdateSchema };
