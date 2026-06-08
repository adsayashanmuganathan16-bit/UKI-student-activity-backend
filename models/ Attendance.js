const pool = require("../config/db");

class Attendance {
  static async mark(data) {
    const { studentId, courseId, date, status, remarks } = data;

    return await pool.execute(
      `INSERT INTO attendance 
      (studentId,courseId,date,status,remarks) 
      VALUES (?,?,?,?,?)`,
      [studentId, courseId, date, status, remarks]
    );
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM attendance");
    return rows;
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.execute(
      "SELECT * FROM attendance WHERE studentId=?",
      [studentId]
    );
    return rows;
  }

  static async findByCourse(courseId) {
    const [rows] = await pool.execute(
      "SELECT * FROM attendance WHERE courseId=?",
      [courseId]
    );
    return rows;
  }
}

module.exports = Attendance;