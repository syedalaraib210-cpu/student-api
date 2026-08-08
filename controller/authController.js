const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const logger = require("../utils/logger");
const userSchema = require("../validations/userValidations");
const sendEmail = require("../utils/sendEmail");
const crypto = require("crypto");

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

        logger.info("User registered successfully");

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
            logger.warn("Invalid login attempt");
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

        logger.info("User logged in successfully");

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        next(error);

    }
};

const forgotPassword = async (req, res, next) => {

    try{

        const { email } = req.body;

        const user = await User.findOne({ email });

        if(!user){

            return res.status(404).json({

                message:"User not found"

            });

        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = resetToken;

        user.resetPasswordExpire = Date.now() + 10*60*1000;

        await user.save();

        const resetURL = `http://localhost:3000/reset-password/${resetToken}`;

        const message = `
            You requested a password reset.

            Click the link below:

            ${resetURL}

            This link expires in 10 minutes.
            `;

        await sendEmail(

            user.email,

            "Password Reset Request",

            message

        );

        res.status(200).json({

            success:true,

            message:"Password reset email sent"

        });

    }

    catch(error){

        next(error);

    }

};

const resetPassword = async (req, res, next) => {

    try {

        const { token } = req.params;

        const { password } = req.body;

        const user = await User.findOne({

            resetPasswordToken: token,

            resetPasswordExpire: { $gt: Date.now() }

        });

        if (!user) {

            return res.status(400).json({

                message: "Invalid or expired token"

            });

        }

        const hashedPassword = await bcrypt.hash(password,10);

        user.password = hashedPassword;

        user.resetPasswordToken = undefined;

        user.resetPasswordExpire = undefined;

        await user.save();

        res.status(200).json({

            success:true,

            message:"Password reset successful"

        });

    }

    catch(error){

        next(error);

    }

};

module.exports = {
    register,
    login,
    forgotPassword,
    resetPassword
};