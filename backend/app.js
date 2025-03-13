const express = require('express');

const app = express();

const dotenv = require('dotenv');
dotenv.config(); // for using dotenv file


const cors = require('cors'); // to connect frontend and backend 

const {connectToDB} = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
connectToDB;

app.use(cors({
    origin: "http://localhost:3000",  // Replace with your frontend URL
    credentials: true  // Allow cookies & authentication headers
}));  // for allowing cross-origin requests
app.use(express.json());
app.use(express.urlencoded({ extended : true }));

app.get('/', (req, res) => {
    res.send('Welcome to Home');
})


app.use('/user',userRoutes);
app.use('/admin',adminRoutes);

app.get('*', async (req, res) => {
    res.status(404).json({ message: "Page not found" });
})

// end--------------------------------
const port = process.env.PORT;
app.listen(port , (req, res) => {
    console.log(`Server is running on http://localhost:${port}`);
});

