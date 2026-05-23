const mongoose=require('mongoose');

const courseSchema=new mongoose.Schema({
   image:{
    type:String,
    required:true
   },
    name:{
        type:String,
        required:true
    },
    totalFee:{
        type:Number,
        default:25000,
        required:true
    },
    discountedFee:{
        type:Number,
        default:20000
    },
    description:{
        type:String,
        required:true
    },
    courseDuration:{
        type:Number,
        default:6
    }
})

const courseModel=mongoose.model('course',courseSchema)

module.exports=courseModel