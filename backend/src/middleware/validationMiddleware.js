const Joi = require('joi');

// User validation schema
const userSchema = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).optional(),
  password: Joi.string()
    .min(8)
    .max(16)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])'))
    .required()
    .messages({
      'string.pattern.base': 'Password must contain at least one uppercase letter and one special character'
    }),
  role: Joi.string().valid('admin', 'user', 'store_owner').optional()
});

// Store validation schema
const storeSchema = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).optional(),
  owner_id: Joi.number().integer().optional()
});

// Rating validation schema
const ratingSchema = Joi.object({
  rating_value: Joi.number().integer().min(1).max(5).required(),
  user_id: Joi.number().integer().optional(),
  store_id: Joi.number().integer().optional()
});

// Validation middleware function
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    next();
  };
};

module.exports = {
  validateUser: validate(userSchema),
  validateStore: validate(storeSchema),
  validateRating: validate(ratingSchema)
};