const pool = require("../config/db");

class Course {
  static async create(data) {
    const { courseName, duration, instructorName, description } = data;

    return await pool.execute(
      "INSERT INTO courses (courseName,duration,instructorName,description) VALUES (?,?,?,?)",
      [courseName, duration, instructorName, description]
    );
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM courses");
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      "SELECT * FROM courses WHERE id=?",
      [id]
    );
    return rows[0];
  }
}

module.exports = Course;