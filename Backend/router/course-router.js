const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");


const {
    createCourse,
    getCourses,
    getSingleCourse,
    updateCourse,
    deleteCourse,
    countCourses
} = require("../Controller/course-controller");


router.post("/create",upload.single("image"), createCourse);

router.get("/all", getCourses);

router.get("/single/:id", getSingleCourse);

router.put("/update/:id",upload.single("image"), updateCourse);

router.delete("/delete/:id", deleteCourse);
router.get('/count', countCourses);

module.exports = router;