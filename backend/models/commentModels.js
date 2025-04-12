const mongoose = require("mongoose");

const CommentSchema = mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    blog: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "blog",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("comment", CommentSchema);
