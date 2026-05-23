const Course = require("../models/course-model");


// CREATE COURSE
const createCourse = async (req, res) => {
    try {

        const name = req.body?.name;
        const totalFee = req.body?.totalFee;
        const discountedFee = req.body?.discountedFee;
        const description = req.body?.description;
        const courseDuration = req.body?.courseDuration;
        const imageFile = req.file;
        if (!name || !description||!courseDuration||!discountedFee||!totalFee||!imageFile) {
            return res.status(400).json({
                message: "Required fields are missing"
            });
        }

        const newCourse = await Course.create({
            image:imageFile.path,
            name,
            totalFee,
            discountedFee,
            description,
            courseDuration
        });
         
        res.status(201).json({
            message: "Course created successfully",
            data: newCourse
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getCourses = async (req, res) => {
    try {

        const courses = await Course.find();

        res.status(200).json({
            message: "Courses fetched successfully",
            data: courses
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getSingleCourse = async (req, res) => {
    try {

        const { id } = req.params;

        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            data: course
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const updateCourse = async (req, res) => {
    try {

        const { id } = req.params;

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course updated successfully",
            data: updatedCourse
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const deleteCourse = async (req, res) => {
    try {

        const { id } = req.params;

        const deletedCourse = await Course.findByIdAndDelete(id);

        if (!deletedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const countCourses = async (req, res) => {

    try {
        const courseCount = await Course.countDocuments();
        res.status(200).json({
            message: "Course count fetched successfully",
            data: courseCount
        });
    } catch (error) {
        res.status(500).json({
            message: error.message

        });
    }
};



module.exports = {
    createCourse,
    getCourses,
    getSingleCourse,
    updateCourse,
    deleteCourse,
    countCourses
};