const User = require('../models/user-model');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Signup = async (req, res) => {
    try {
        const { name, email, phone, password, confirm_password } = req.body;


        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        if (password !== confirm_password) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }


        const hash_password = await bcrypt.hash(password, 10);


        const newUser = new User({
            name,
            email,
            phone,
            password: hash_password,
            confirm_password: confirm_password
        });

        await newUser.save();

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};



const login = async (req, res) => {
    try {
        const { email, password } = req.body;


        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            success: true,
            user: {
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getSignup = async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
const editUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone, role } = req.body;
        const user = await User.findByIdAndUpdate(id, { name, email, phone, role }, { new: true });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            data: user
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }

}

const totalUsers = async (req, res) => {
    try {
        const count = await User.countDocuments();
        return res.status(200).json({
            message: "Total users fetched successfully",
            data: count
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
const getSignalUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json({
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};



module.exports = { Signup, login, getSignup, deleteUser, editUser, getSignalUser, totalUsers };