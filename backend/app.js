require("dotenv").config();
require("./config/passport");
const express = require("express");
const app = express();
const cors = require("cors"); // to connect frontend and backend
const { dbconnect } = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
const microsoft = require("./routes/microsoft");
const cookieParser = require("cookie-parser");
const port = process.env.PORT || 7002;
const passport = require("passport");
const session = require("express-session");
const sessionSecret = process.env.SESSION_SECRET || null;

dbconnect();
app.use(
  cors({
    origin: "http://localhost:3000", // Replace with your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // Allow cookies & authentication headers
  })
); // for allowing cross-origin requests
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use("/user", userRoutes);
app.use("/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/auth", microsoft);

app.get("/", (req, res) => {
  res.send("Welcome to Home");
});

app.get("*", async (req, res) => {
  res.status(404).json({ message: "Page not found" });
});

app.listen(port, (req, res) => {
  console.log(`Server is running on http://localhost:${port}`);
});
