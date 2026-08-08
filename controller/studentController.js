const Student= require("../models/students");

const logger = require("../utils/logger");

const studentSchema = require("../validations/studentValidations");

// get one student
const getStudent= async(req,res,next) =>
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
        next(error);
    }
};

// get all students
const getStudents= async(req,res,next) =>
{
    try{
        const limit = parseInt(req.query.limit) || 5;
        const page = parseInt(req.query.page) || 1;
        const skip = (page-1) * limit;
        const filter ={};
        const sort = req.query.sort || "name";
        if(req.query.city)
        {
            filter.city = req.query.city;
        }
        if(req.query.age)
        {
            filter.age = Number(req.query.age);
        }

        const students = await Student.find(filter).sort(sort).skip(skip).limit(limit);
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
        next(error);
    }
};


// CREATE STUDENT
const createStudent = async (req, res,next) => {


    try {

        const student = await Student.create(req.body);

        logger.info("Student created successfully");

        res.status(201).json(student);

    } catch (error) {

        next(error);

    }

};


// UPDATE STUDENT
const updateStudent = async (req, res,next) => {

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
        logger.info("Student updated successfully");

        res.status(200).json(student);

    } catch (error) {

        next(error);

    }

};

// DELETE STUDENT
const deleteStudent = async (req, res,next) => {

    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }
        logger.info("Student updated successfully");

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        next(error);

    }

};


const uploadPhoto = async (req,res,next)=>{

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

        next(error);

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
