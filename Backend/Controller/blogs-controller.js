const Blogs = require("../models/blogs-model");

const createBlogs = async (req, res) => {
    try {

        const title= req.body?.title;
        const description =req.body?.description;
        const imageFile = req.file;
        if (!imageFile ||!title || !description) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }


        const newBlog = await Blogs.create({
            image:imageFile.path,
            title,
            description
        });

        res.status(201).json({
            message: "Blog created successfully",
            data: newBlog
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

const getBlogs = async (req, res) => {

    try {

        const blogs = await Blogs.find();

        res.status(200).json({
            message: "Blogs fetched successfully",
            data: blogs
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get Single Blog
const getSingleBlog = async (req, res) => {

    try {

        const { id } = req.params;

        const blog = await Blogs.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json({
            data: blog
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Update Blog
const updateBlog = async (req, res) => {

    try {

        const { id } = req.params;

        const updatedBlog = await Blogs.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json({
            message: "Blog updated successfully",
            data: updatedBlog
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Delete Blog
const deleteBlog = async (req, res) => {

    try {

        const { id } = req.params;

        const deletedBlog = await Blogs.findByIdAndDelete(id);

        if (!deletedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json({
            message: "Blog deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const countBlogs = async (req, res) => {

    try {
        const count = await Blogs.countDocuments();
        res.status(200).json({
            message: "Blogs count fetched successfully",

            data: count
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = {
    createBlogs,
    getBlogs,
    getSingleBlog,
    updateBlog,
    countBlogs,
    deleteBlog
};

