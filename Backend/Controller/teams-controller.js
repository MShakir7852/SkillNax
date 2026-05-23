const Team = require("../models/teams-model");


// Create Team Member
const createTeam = async (req, res) => {

    try {
        const  name = req.body?.name;
        const description=req.body?.description;
        const phone=req.body?.phone;
        const email=req.body?.email;
         const image=req.file;


        if (!image ||!name || !description || !phone || !email) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const newTeam = await Team.create({
            image:image.path,
            name,
            description,
            phone,
            email
        });

        res.status(201).json({
            message: "Team member created successfully",
            data: newTeam
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get All Team Members
const getTeams = async (req, res) => {

    try {

        const teams = await Team.find();

        res.status(200).json({
            message: "Team data fetched successfully",
            data: teams
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get Single Team Member
const getSingleTeam = async (req, res) => {

    try {

        const { id } = req.params;

        const team = await Team.findById(id);

        if (!team) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.status(200).json({
            data: team
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Update Team Member
const updateTeam = async (req, res) => {

    try {

        const { id } = req.params;

        const updatedTeam = await Team.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedTeam) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.status(200).json({
            message: "Team member updated successfully",
            data: updatedTeam
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Delete Team Member
const deleteTeam = async (req, res) => {

    try {

        const { id } = req.params;

        const deletedTeam = await Team.findByIdAndDelete(id);

        if (!deletedTeam) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.status(200).json({
            message: "Team member deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const countTeams = async (req, res) => {
    try {
        const teamCount = await Team.countDocuments();
        res.status(200).json({
            message: "Total team members count",
            data: teamCount
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createTeam,
    getTeams,
    getSingleTeam,
    updateTeam,
    deleteTeam,
    countTeams
};