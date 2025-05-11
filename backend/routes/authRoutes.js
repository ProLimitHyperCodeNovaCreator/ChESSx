const jwt = require("jsonwebtoken");
require("dotenv").config();
const key = process.env.JWT_SECRET_KEY || null;
const express = require("express");
const passport = require("passport");
require("../config/passport");
const router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// Handle Google OAuth callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:3000/login",
  }),
  (req, res) => {
    const user = req.user;
    if (user.isBanned) {
      return res.redirect("http://localhost:3000/login?error=banned");
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, key, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      httpOnly: true, // Prevents XSS attacks
      secure: false, // Use HTTPS in production -> process.env.NODE_ENV === "production"
      sameSite: "Lax",
      maxAge: 3600000, // 1 hour expiration
    });

    // Redirect to frontend
    res.redirect("http://localhost:3000");
  }
);

router.get("/logout", (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "Lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error during logout", error: error.message });
  }
});

module.exports = router;
