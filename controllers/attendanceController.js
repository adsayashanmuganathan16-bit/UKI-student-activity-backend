const pool = require("../config/db");

const markAttendance = async (req, res) => {
  const { studentId, courseId, attendanceDate, status, remarks } = req.body;
  try {
    const normalizedStatus = status ? status.toLowerCase() : 'present';
    await pool.execute(
      "INSERT INTO attendance (studentId, courseId, attendanceDate, status, remarks) VALUES (?, ?, ?, ?, ?)",
      [studentId, courseId, attendanceDate, normalizedStatus, remarks]
    );
    res.status(201).json({ message: "Attendance marked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllAttendance = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM attendance");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getStudentAttendance = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM attendance WHERE studentId = ?", [req.params.studentId]);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { markAttendance, getAllAttendance, getStudentAttendance };