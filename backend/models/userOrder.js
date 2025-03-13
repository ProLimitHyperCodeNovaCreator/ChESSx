const mongoose = require('mongoose');
const Joi = require('joi');

const userOrderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 50,
    },
    roll: {
      type: String,
      required: true,
      unique: true,
      minLength: 8,
      maxLength: 8,
    },
    size: {
      type: String,
      required: true,
      enum: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    color: {
      type: String,
      required: true,
      enum: ['GREEN', 'BLUE', 'BROWN', 'ORANGE'],
    },
  },
  { timestamps: true }
);

const UserOrder = mongoose.model('UserOrder', userOrderSchema);

const validateUserOrder = (data) => {
  const schema = Joi.object({
    name: Joi.string()
      .trim()
      .min(3)
      .max(50)
      .required()
      .messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 3 characters',
        'string.max': 'Name cannot exceed 50 characters',
      }),

    roll: Joi.string()
      .length(8)
      .required()
      .messages({
        'string.empty': 'Roll number is required',
        'string.length': 'Roll number must be exactly 8 characters',
      }),

    size: Joi.string()
      .valid('S', 'M', 'L', 'XL', 'XXL')
      .required()
      .messages({
        'any.only': 'Size must be one of S, M, L, XL, XXL',
        'string.empty': 'Size is required',
      }),

    quantity: Joi.number()
      .integer()
      .min(1)
      .max(10)
      .required()
      .messages({
        'number.base': 'Quantity must be a number',
        'number.min': 'Quantity must be at least 1',
        'number.max': 'Quantity cannot exceed 10',
      }),

    color: Joi.string()
      .valid('GREEN', 'BLUE', 'BROWN', 'ORANGE')
      .required()
      .messages({
        'any.only': 'Color must be one of green, blue, brown, or orange',
        'string.empty': 'Color is required',
      }),
  });

  return schema.validate(data, { abortEarly: false }); // Ensures all validation errors are returned
};

module.exports = { UserOrder, validateUserOrder };
