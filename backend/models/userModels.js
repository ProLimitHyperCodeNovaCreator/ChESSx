const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      required: true,
      enum: ["admin", "user"],
      default: "user",
    },
    isBanned: { 
      type: Boolean, 
      default: false 
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("user", userSchema);
