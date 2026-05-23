const express = require("express");
const upload = require("../middleware/upload");

const router = express.Router();

const {
    createTeam,
    getTeams,
    getSingleTeam,
    updateTeam,
    deleteTeam,
    countTeams
} = require("../Controller/teams-controller");

router.post("/create", upload.single("image"),createTeam);
router.get("/all", getTeams);
router.get("/single/:id", getSingleTeam);
router.put("/update/:id", upload.single("image"), updateTeam);
router.get('/count', countTeams);
router.delete("/delete/:id", deleteTeam);


module.exports = router;