// routes/auth.js
const express = require("express");
const jwt = require("jsonwebtoken");
const { ConfidentialClientApplication } = require("@azure/msal-node");
const User = require("../models/userModels");
const router = express.Router();
const dotenv = require("dotenv");
dotenv.config();

console.log("redirect uri : ", process.env.AZURE_AD_REDIRECT_URI);

const msalConfig = {
  auth: {
    clientId: process.env.AZURE_AD_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${process.env.AZURE_AD_TENANT_ID}`,
    clientSecret: process.env.AZURE_AD_CLIENT_SECRET,
  },
};

const cca = new ConfidentialClientApplication(msalConfig);

router.get("/login", (req, res) => {
  console.log(process.env.AZURE_AD_REDIRECT_URI);
  const authUrlParams = {
    scopes: ["openid", "profile", "email"],
    redirectUri: process.env.AZURE_AD_REDIRECT_URI,
  };

  cca
    .getAuthCodeUrl(authUrlParams)
    .then((response) => {
      res.redirect(response);
    })
    .catch((err) => res.status(500).send(err.message));
});

router.get("/redirect", async (req, res) => {
  console.log(process.env.AZURE_AD_REDIRECT_URI);
  const tokenRequest = {
    code: req.query.code,
    scopes: ["openid", "profile", "email"],
    redirectUri: process.env.AZURE_AD_REDIRECT_URI,
  };

  try {
    const response = await cca.acquireTokenByCode(tokenRequest);
    const { idTokenClaims } = response;

    // Check domain
    if (!idTokenClaims.email.endsWith("@iitp.ac.in")) {
      return res.status(403).send("Access denied. Not an IITP email.");
    }

    // Create custom JWT
    const customToken = jwt.sign(
      {
        email: idTokenClaims.email,
        name: idTokenClaims.name,
        oid: idTokenClaims.oid,
      },
      process.env.SESSION_SECRET,
      { expiresIn: "30d" }
    );

    // Send JWT as cookie (or token response)
    res.cookie("token", customToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    let user = await User.findOne({ email: idTokenClaims.email });
    if (!user) {
      user = await User.create({
        email: idTokenClaims.email,
        password: "oauth",
        role: "user",
      });
      console.log("user created Successfully");
    }

    console.log("Logged in Successfully");
    res.redirect(process.env.FRONTEND_URL || "http://localhost:3000/"); // Redirect to your frontend app
  } catch (error) {
    console.error("Auth error:", error);
    res.status(500).send("Authentication failed");
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  console.log("Logged out Successfully");
  res.redirect(process.env.FRONTEND_URL || "http://localhost:3000/"); // Redirect to your frontend app
});

module.exports = router;
