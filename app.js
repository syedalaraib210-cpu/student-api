require("dotenv").config();

const express= require("express");

const swaggerUI = require("swagger-ui-express");

const swaggerSpec = require("./config/swagger");

const helmet = require("helmet");

const cors = require("cors");

const mongoSanitize = require("express-mongo-sanitize");

const hpp = require("hpp");

const morgan = require("morgan");

const rateLimit = require("express-rate-limit");

const limiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 100,

    message: "Too many requests. Please try again later."

});

const app= express();

app.use(helmet());

app.use(cors());

app.use(mongoSanitize());

app.use(limiter);

app.use(hpp());

app.use(morgan("dev"));

const connectDB = require("./config/studentDB");

const student = require("./models/students");

const router = require("./routes/studentRoutes");

const authRoutes = require("./routes/authRoutes");

const errorHandler = require("./middleware/errorMiddleware");

//CONNECT DATABASE
connectDB();

//// Middleware
app.use(express.json());

app.use(
    "/api-docs",
    swaggerUI.serve,
    swaggerUI.setup(swaggerSpec)
);

// Home Route
app.get("/",(req,res) =>
{
    res.send("Welcome to home page");
});

// Student Routes
app.use("/students",router);

app.use("/auth", authRoutes);

app.use("/uploads", express.static("uploads"));

app.use(errorHandler);

module.exports = app;