const Student= require("../models/students");

const studentSchema = require("../validations/studentValidations");

const asynHandle= require("../utils/asyncHandler");

// get one student
const getStudent= async(req,res) =>
{
    try{
        const student = await Student.findById(req.params.id);
        if(!student)
        {
            res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json(student);
    }
    catch(error)
    {
        res.status(500).json({
            message: error.message
        });
    }
};

// get all students
const getStudents= asyncHandler(async(req,res) =>
{
    try{
        const students = await Student.find();
        if(!students)
        {
            res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json(students);
    }
    catch(error)
    {
        res.status(500).json({
            message: error.message
        });
    }
});


// CREATE STUDENT
const createStudent = async (req, res) => {


    try {

        const student = await Student.create(req.body);

        res.status(201).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// UPDATE STUDENT
const updateStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// DELETE STUDENT
const deleteStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const uploadPhoto = async (req,res)=>{

    try{

        if(!req.file){

            return res.status(400).json({
                message:"No file uploaded"
            });

        }

        const student = await Student.findById(req.params.id);

        if(!student){

            return res.status(404).json({
                message:"Student not found"
            });

        }

        student.photo = req.file.filename;

        await student.save();

        res.status(200).json({

            message:"Photo uploaded successfully",

            student

        });

    }

    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

}


module.exports = {

    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
    uploadPhoto

};
