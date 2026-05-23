const express = require('express');

const router = express.Router();
const upload = require("../middleware/upload");

const {
    createBlogs,
    getBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
    countBlogs
} = require('../Controller/blogs-controller');

router.post("/create", upload.single("image"), createBlogs);
router.get('/all', getBlogs);
router.get('/single/:id', getSingleBlog);
router.put('/update/:id', upload.single("image"), updateBlog);
router.delete('/delete/:id', deleteBlog);
router.get('/count', countBlogs);
module.exports = router;