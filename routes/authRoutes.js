const express = require("express");
const router = express.Router();
const authRouter= require("../controller/authController");
const userSchema = require("../validations/userValidations");
const validationMiddleware = require("../middleware/validationMiddleware");
router.post("/login", authRouter.login);
router.post("/register",validationMiddleware(userSchema),authRouter.register);
module.exports= router;