const express= require("express");
const app= express();

const connectDB = require("./config/studentDB");

const student = require("./models/students");

const router = require("./routes/studentRoutes");

const authRoutes = require("./routes/authRoutes");

//CONNECT DATABASE
connectDB();

//// Middleware
app.use(express.json());

// Home Route
app.get("/",(req,res) =>
{
    res.send("Welcome to home page");
});

// Student Routes
app.use("/students",router);

app.use("/auth", authRoutes);

app.use("/uploads", express.static("uploads"));

module.exports = app;