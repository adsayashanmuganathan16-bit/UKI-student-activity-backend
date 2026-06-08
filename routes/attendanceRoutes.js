const express = require("express");
const router = express.Router();
const ac = require("../controllers/attendanceController");

// 1. வருகையைப் பதிவு செய்ய (POST)
router.post("/", ac.markAttendance);

// 2. குறிப்பிட்ட மாணவரின் வருகையைப் பார்க்க (GET)
router.get("/student/:studentId", ac.getStudentAttendance);

// 3. அனைத்து வருகைகளையும் பார்க்க விரும்பினால் (புதிதாகச் சேர்க்கவும்)
router.get("/", ac.getAllAttendance); 

module.exports = router;