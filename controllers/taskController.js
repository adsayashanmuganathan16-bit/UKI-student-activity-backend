const pool = require("../config/db");

// 1. அனைத்துப் பணிகளையும் பெறுதல்
exports.getAllTasks = async (req, res) => {
  try {
    // id-ஐ taskId என்று மாற்றிப் பெறுகிறோம்
    const [rows] = await pool.execute(
      "SELECT id AS taskId, courseId, title, description, dueDate, priority, status, createdAt FROM tasks"
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. புதிய பணியை உருவாக்குதல்
exports.createTask = async (req, res) => {
  const { courseId, title, description, dueDate, priority, status } = req.body;
  try {
    const [result] = await pool.execute(
      "INSERT INTO tasks (courseId, title, description, dueDate, priority, status) VALUES (?, ?, ?, ?, ?, ?)",
      [courseId, title, description, dueDate, priority, status]
    );
    // இங்கேயும் taskId என்ற பெயரிலேயே பதில் அனுப்பலாம்
    res.status(201).json({ message: "Task created successfully", taskId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. குறிப்பிட்ட பாடத்திற்கான பணிகளை மட்டும் பெறுதல்
exports.getTasksByCourse = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id AS taskId, courseId, title, description, dueDate, priority, status, createdAt FROM tasks WHERE courseId = ?",
      [req.params.courseId]
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};