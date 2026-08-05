const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userSchema = require("../validations/userValidations");
const sendEmail = require("../utils/sendEmail");

const register = async (req, res,next) =>
{

    try
    {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if(existingUser)
        {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        await sendEmail(
            email,
           "Welcome to Student API",
           `Hello ${name},

            Welcome to Student API!

            Your account has been created successfully.

           Thank you for registering.`
        );

        res.status(201).json({
            message: "User registered successfully"
        });

    }
    catch(error)
    {
        next(error);
    }
};

const login = async (req, res,next) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "20h"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        next(error);

    }
};

module.exports = {
    register,
    login
};