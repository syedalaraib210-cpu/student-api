const express = require("express");
const router = express.Router();
const authRouter= require("../controller/authController");
router.post("/login", authRouter.login);
router.post("/register",authRouter.register);
module.exports= router;