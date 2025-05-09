const mongoose = require("mongoose");
const Joi = require("joi");

const Event_Registrations = new mongoose.Schema(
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
    events: {
        type: [String],  // Array of strings to store multiple events
        required: true,
        validate: {
          validator: (v) => Array.isArray(v) && v.length > 0,
          message: "At least one event must be selected",
        },
      },
  },
  { timestamps: true }
);

const Event_Register = mongoose.model("Event_Register", Event_Registrations);

const validateEvent_Register = (data) => {
  const schema = Joi.object({
    name: Joi.string().trim().min(3).max(50).required().messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name cannot exceed 50 characters",
    }),

    roll: Joi.string().length(8).required().messages({
      "string.empty": "Roll number is required",
      "string.length": "Roll number must be exactly 8 characters",
    }),
    events: Joi.array().items(
        Joi.string().trim().min(1).messages({
          "string.empty": "Event name cannot be empty",
          "string.min": "Event name must contain at least 1 character",
        })
      ).min(1).required().messages({
        "array.base": "Events must be an array",
        "array.min": "At least one event must be selected",
      }),
  });

  return schema.validate(data, { abortEarly: false }); // Ensures all validation errors are returned
};

module.exports = { Event_Register, validateEvent_Register };
