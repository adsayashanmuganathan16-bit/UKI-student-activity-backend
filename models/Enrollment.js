const pool = require("../config/db");

class Enrollment {
  static async enroll(studentId, courseId) {
    return await pool.execute(
      "INSERT INTO enrollments (studentId,courseId) VALUES (?,?)",
      [studentId, courseId]
    );
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.execute(
      "SELECT * FROM enrollments WHERE studentId=?",
      [studentId]
    );
    return rows;
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM enrollments");
    return rows;
  }
}

module.exports = Enrollment;