const express= require("express");
const authenticate = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");
const router=express.Router();
const {

    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent
} = require("../controller/studentController");
router.get(
    "/",
    authenticate,
    getStudents
);
router.get("/:id",authenticate,getStudent);
router.post("/",authenticate,createStudent);
router.put("/:id",authenticate,updateStudent);
router.delete("/:id",authenticate,authorizeAdmin,deleteStudent);

module.exports = router;
