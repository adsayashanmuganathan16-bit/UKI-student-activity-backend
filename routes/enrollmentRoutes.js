const express = require("express");
const router = express.Router();
const ec = require("../controllers/enrollmentController");

router.post("/", ec.createEnrollment);
router.get("/", ec.getAllEnrollments);
router.get("/student/:studentId", ec.getEnrollmentsByStudent);
router.get("/course/:courseId", ec.getEnrollmentsByCourse);
router.delete("/:id", ec.deleteEnrollment);

module.exports = router;