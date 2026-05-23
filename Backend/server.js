const express=require('express');
require('dotenv').config();
const connectDB=require('../Backend/db/db')
const cors=require('cors');
const app=express();
const user_router=require('../Backend/router/user-router')
const enrollement_router=require('../Backend/router/enrolllment-router')
const blogRoutes = require('./router/blogs_router');
const teamRoutes = require("./router/team-routers");
const courseRoutes = require("./router/course-router");



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/api/auth/user', user_router);
app.use('/api/enroll',enrollement_router);
app.use('/api/blogs', blogRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/course", courseRoutes);




connectDB()
const PORT=process.env.PORT;
app.listen(PORT,()=>{
console.log("Server is running at 3000 port");
})