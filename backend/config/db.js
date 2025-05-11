// config/db.js
require("dotenv").config();
const mongoose = require("mongoose");
const { userConcern } = require("../models/userConcern");

const dbconnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.CONNECTION_STRING,{
      // i use my personal database so i commented ssl
      // ssl: true,
    });
    console.log(
      `Database connected : ${connect.connection.host}, ${connect.connection.name}`
    );
  } catch (err) {
    console.log("error detected execution terminated with exit code: 1");
    console.error(err);
    process.exit(1);
  }
};

module.exports = { dbconnect, userConcern };
