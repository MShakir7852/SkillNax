const mongoose=require('mongoose');

const blogSchema=new mongoose.Schema({
    image:{
    type:String,
    required:true
},
title:{
    type:String,
    required:true},
date:{
    type:String,
   default: () => {
            const today = new Date();

            const day = String(today.getDate()).padStart(2, '0');
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const year = today.getFullYear();

            return `${day}-${month}-${year}`;
        }
},
description:{
    type:String,
    required:true
}
});
const blogs=mongoose.model('blog',blogSchema)

module.exports=blogs;