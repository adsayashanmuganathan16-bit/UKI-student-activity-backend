const pool = require("../config/db");

class Task {
  static async create(data) {
    const { courseId, title, description, dueDate, priority } = data;

    return await pool.execute(
      "INSERT INTO tasks (courseId,title,description,dueDate,priority,status) VALUES (?,?,?,?,?,?)",
      [courseId, title, description, dueDate, priority, "active"]
    );
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM tasks");
    return rows;
  }

  static async findByCourse(courseId) {
    const [rows] = await pool.execute(
      "SELECT * FROM tasks WHERE courseId=?",
      [courseId]
    );
    return rows;
  }
}

module.exports = Task;