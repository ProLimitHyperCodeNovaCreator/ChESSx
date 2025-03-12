const express = require("express");
const router = express.Router();

const { validateModel, userConcern } = require("../models/userConcern");
const dotenv = require("dotenv");
dotenv.config();

router.post("/message", async (req, res) => {
  try {
    const validationResult = validateModel(req.body);

    if (!validationResult) {
      return res.status(500).json({ message: "Validation function error" });
    }

    const { error } = validationResult; // ✅ Properly destructuring `error`
    
    if (error) {
      return res.status(400).json({
        message: error.details.map((err) => err.message).join(", "),
      });
    }

    let user = new userConcern(req.body);
    user = await user.save();

    res.status(201).json({
      message: "Message sent successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error(error);
  }
});

module.exports = router;
