const express = require("express");
const router = express.Router();
const tc = require("../controllers/taskController");

// அனைத்துப் பணிகளையும் பார்க்க (இந்த வரிதான் விடுபட்டிருந்தது)
router.get("/", tc.getAllTasks); 

// புதிய பணியை உருவாக்க
router.post("/", tc.createTask); 

// பாடத்தின் படி பணிகளைப் பார்க்க
router.get("/course/:courseId", tc.getTasksByCourse); 

module.exports = router;