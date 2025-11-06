const Joi = require('joi');

// Validation schemas
const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const activitySchema = Joi.object({
  name: Joi.string().max(100).required(),
  category: Joi.string().valid('Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Meals', 'Travel', 'Other').required(),
  duration: Joi.number().min(0.1).required(),
  startTime: Joi.date().required(),
  endTime: Joi.date().required(),
  date: Joi.date().required(),
  notes: Joi.string().max(500).optional()
});

const updateUserSchema = Joi.object({
  username: Joi.string().min(3).max(30).optional(),
  email: Joi.string().email().optional(),
  preferences: Joi.object({
    theme: Joi.string().valid('light', 'dark').optional(),
    chartColors: Joi.string().optional()
  }).optional()
});

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(6).required()
});

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({ message: 'Validation error', errors });
    }
    
    next();
  };
};

module.exports = {
  validateRegister: validate(registerSchema),
  validateLogin: validate(loginSchema),
  validateActivity: validate(activitySchema),
  validateUpdateUser: validate(updateUserSchema),
  validateChangePassword: validate(changePasswordSchema)
};

