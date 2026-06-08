const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

// 1. எல்லா ரௌட்டுகளையும் இம்போர்ட் செய்கிறோம்
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const taskRoutes = require("./routes/taskRoutes");
const taskSubmissionRoutes = require("./routes/taskSubmissionRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Backend is running successfully" });
});

// 2. அனைத்து ரௌட்டுகளையும் பயன்பாட்டிற்கு கொண்டு வருகிறோம்
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/task-submissions", taskSubmissionRoutes);
app.use("/api/attendance", attendanceRoutes);

// 🌟 எரர் மிடில்வேர் மாற்றம்: இப்போ அசல் எரர் என்னவோ அதைத் துல்லியமாக வெளியே தள்ளும்!
app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR ACCURRED:", err.stack);
  res.status(500).json({ error: err.message || "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});