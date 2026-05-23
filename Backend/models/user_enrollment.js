const mongoose = require('mongoose');

const user_Enrollment_Schema = mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },
    course: {
        type: String,
        enum: ["Web Development", "Graphic Designing", "Digital Marketing", "SEO", "Wordpress", "Freelancing"],
        required: true
    },
    payment: {
        type: String,
        enum: ["Jazzcash", "Easypaisa", "Banktransfer"],
        required: true
    },
    message: {
        type: String,
        required: true
    }

});

const Enrollment=mongoose.model("Enrollment",user_Enrollment_Schema);

module.exports=Enrollment;