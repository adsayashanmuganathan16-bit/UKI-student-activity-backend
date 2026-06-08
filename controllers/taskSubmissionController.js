const pool = require("../config/db");

// 1. பங்க்ஷன்களை இப்படி எழுதுங்கள்
const submit = async (req, res) => {
  try {
    const { studentId, taskId, courseId, submissionText, submissionLink, submittedDate, marks, feedback, resultStatus } = req.body;
    
    // உங்கள் INSERT குவரி இங்கே...
    await pool.execute(
      "INSERT INTO task_submissions (userId, taskId, courseId, submissionText, submissionLink, submittedDate, marks, feedback, resultStatus) VALUES (?,?,?,?,?,?,?,?,?)",
      [studentId, taskId, courseId, submissionText, submissionLink, submittedDate, marks, feedback, resultStatus]
    );

    res.status(201).json({ message: "Submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM task_submissions");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. கடைசியில் இப்படி எக்ஸ்போர்ட் செய்யுங்கள்
module.exports = {
  submit,
  getAll
};