const mongoose = require("mongoose");

const Joi = require("joi");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    minlength: [3, "Name must be at least 2 characters long"],
    maxlength: [50, "Name cannot exceed 50 characters"],
    trim: true, // Add trimming,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    match: [
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
      "Please enter a valid email address",
    ],
    unique: true,
  },
  subject: {
    type: String,
    required: [true, "Write your Subject"],
    minlength: [3, "Subject must be at least 2 characters long"],
    maxlength: [100, "Subject cannot exceed 100 characters"],
    trim: true,
  },
  message: {
    type: String,
    required: [true, "Write your message"],
    minlength: [2, "Message must be at least 2 characters long"],
    maxlength: [200, "Message cannot exceed 200 characters"],
    trim: true,
  },
});

function validateModel(data) {
  const schema = Joi.object({
    name: Joi.string().min(3).max(50).required().trim(),
    email: Joi.string()
      .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
      .required(),
    subject: Joi.string().min(3).max(100).required().trim(),
    message: Joi.string().min(2).max(200).required().trim(),
  }).messages({
    "any.required": "All fields are required",
    "string.min": "Name must be at least 3 characters long",
    "string.max": "Name cannot exceed 50 characters",
    "string.email": "Please enter a valid email address",
    "string.pattern.base": "Email must be unique",
  });

  return schema.validate(data);
}

module.exports.userConcern = mongoose.model("UserConcern", userSchema);
module.exports.validateModel = validateModel;
