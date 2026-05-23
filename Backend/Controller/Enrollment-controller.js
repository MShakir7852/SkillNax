const EnrollmentModel = require('../models/user_enrollment');

const Enrollment = async (req, res) => {
    try {
        const {
            fullname,
            phone,
            email,
            gender,
            course,
            payment,
            message
        } = req.body;

        if (!fullname || !phone || !email || !gender || !course || !payment || !message) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        const existEmail = await EnrollmentModel.findOne({ email });
        if (existEmail) {
            return res.status(400).json({ message: "You are already enrolled" }); // ✅ return added
        }

        const newEnrollment = await EnrollmentModel.create({
            fullname,
            phone,
            email,
            gender,
            course,
            payment,
            message
        });

        return res.status(201).json({
            message: "Enrollment successful",
            data: newEnrollment
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};


const getEnrollment = async (req, res) => {
    try {
        const allenrollment = await EnrollmentModel.find();

        res.status(200).json({
            success: true,
            count: allenrollment.length,
            data: allenrollment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateEnrollment = async (req, res) => {
    try {
        const enrolleId = req.params.id;
        const existing = await EnrollmentModel.findById(enrolleId);
        if (!existing) {
            return res.status(404).json({ message: "Enrollment not found" });
        }

        const updatedEnrollment = await EnrollmentModel.findByIdAndUpdate(
            enrolleId,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Updated successfully",
            data: updatedEnrollment  
         });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteEnrollment = async (req, res) => {
    try {
        const enrolleId = req.params.id;

        const existing = await EnrollmentModel.findById(enrolleId);
        if (!existing) {
            return res.status(404).json({ message: "Enrollment not found" });
        }

        await EnrollmentModel.findByIdAndDelete(enrolleId);

        res.status(200).json({ message: "Deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getsingleEnrollment = async (req, res) => {
    try {
        const enrolleId = req.params.id;
        const existing = await EnrollmentModel.findById(enrolleId);
        if (!existing) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.status(200).json({
            message: "Enrollment found",
            data: existing
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



const countEnrollment = async (req, res) => {
    try {
        const total = await EnrollmentModel.countDocuments();
        res.status(200).json({
            message: "Total Enrollment",
            totalEnrollment: total
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    Enrollment,
    getEnrollment,
    updateEnrollment,
    getsingleEnrollment,
    deleteEnrollment,
    countEnrollment
};