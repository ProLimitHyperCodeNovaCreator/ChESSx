// config/db.js

const mongoose = require('mongoose');
const { userConcern } = require('../models/userConcern');

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to Database');
}).catch(err => {
    console.error('Connection error:', err);
});

module.exports = { mongoose, userConcern };
