const pool = require("../config/db");

// மாணவர் சேர்க்கை (Enroll in a course)
exports.createEnrollment = async (req, res) => {
  const { studentId, courseId, status } = req.body;
  try {
    const [result] = await pool.execute(
      "INSERT INTO enrollments (studentId, courseId, status) VALUES (?, ?, ?)",
      [studentId, courseId, status || 'enrolled']
    );
    res.status(201).json({ message: "Student enrolled successfully", enrollmentId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// அனைத்து சேர்க்கைப் பட்டியலைப் பெற
exports.getAllEnrollments = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT e.*, u.username, c.courseName 
      FROM enrollments e
      JOIN users u ON e.studentId = u.id
      JOIN courses c ON e.courseId = c.id
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ஒரு மாணவரின் பாடங்களைப் பெற
exports.getEnrollmentsByStudent = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM enrollments WHERE studentId = ?", [req.params.studentId]);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ஒரு பாடத்தில் உள்ள மாணவர்களைப் பெற
exports.getEnrollmentsByCourse = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM enrollments WHERE courseId = ?", [req.params.courseId]);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// சேர்க்கையை நீக்க
exports.deleteEnrollment = async (req, res) => {
  try {
    await pool.execute("DELETE FROM enrollments WHERE id = ?", [req.params.id]);
    res.status(200).json({ message: "Enrollment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};