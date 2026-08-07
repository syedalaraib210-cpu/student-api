const express= require("express");
const authenticate = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");
const studentSchema = require("../validations/studentValidations");
const validationMiddleware = require("../middleware/validationMiddleware");
const router=express.Router();
const {

    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
    uploadPhoto

} = require("../controller/studentController");

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     tags:
 *       - Students
 *     responses:
 *       200:
 *         description: Successfully retrieved all students
 */

router.get(
    "/",
    authenticate,
    getStudents
);
router.get("/:id",authenticate,getStudent);
router.post("/",authenticate,validationMiddleware(studentSchema),createStudent);
router.post(
    "/:id/upload",
    authenticate,
    upload.single("photo"),
    uploadPhoto
);
router.put("/:id",authenticate,updateStudent);
router.delete("/:id",authenticate,authorizeAdmin,deleteStudent);

module.exports = router;
