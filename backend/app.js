require("./config/passport");
const express = require('express');
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors"); // to connect frontend and backend
const cookieParser = require("cookie-parser");
const { connectToDB } = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
const cookieParser = require('cookie-parser');
const passport = require("passport");
const session = require("express-session");
const sessionSecret = process.env.SESSION_SECRET || null;
const microsoft = require("./routes/microsoft");
const { dbconnect } = require("./config/db");

dbconnect();

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended : true }));
app.use(cookieParser());
app.use(session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());
app.use('/user',userRoutes);
app.use('/admin',adminRoutes);
app.use('/api/auth',authRoutes);



app.get("/", (req, res) => {
  res.send("Welcome to Home");
});

app.use("/auth", microsoft);
app.use("/user", userRoutes);
app.use("/admin", adminRoutes);

app.get("*", async (req, res) => {
  res.status(404).json({ message: "Page not found" });
});


const port = process.env.PORT;
app.listen(port, (req, res) => {
  console.log(`Server is running on http://localhost:${port}`);
});
