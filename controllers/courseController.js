const pool = require("../config/db");

// பாடத்தை உருவாக்குதல்
exports.createCourse = async (req, res) => {
  const { courseName, duration, instructorName, description, status } = req.body;
  try {
    // createdAt தானாகவே (DEFAULT CURRENT_TIMESTAMP) விழுந்துவிடும், இருந்தாலும் பாதுகாப்பிற்கு இப்படிச் சேர்க்கலாம்
    const [result] = await pool.execute(
      "INSERT INTO courses (courseName, duration, instructorName, description, status) VALUES (?, ?, ?, ?, ?)",
      [courseName, duration, instructorName, description, status]
    );
    res.status(201).json({ message: "Course created successfully", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// அனைத்து பாடங்களைப் பெறுதல்
exports.getAllCourses = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM courses");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ஒரு குறிப்பிட்ட பாடத்தைப் பெறுதல்
exports.getCourseById = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM courses WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Course not found" });
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// பாடத்தைப் புதுப்பித்தல்
exports.updateCourse = async (req, res) => {
  const { courseName, duration, instructorName, description, status } = req.body;
  try {
    const [result] = await pool.execute(
      "UPDATE courses SET courseName=?, duration=?, instructorName=?, description=?, status=? WHERE id=?",
      [courseName, duration, instructorName, description, status, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Course not found" });
    res.status(200).json({ message: "Course updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// பாடத்தை நீக்குதல்
exports.deleteCourse = async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM courses WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Course not found" });
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};