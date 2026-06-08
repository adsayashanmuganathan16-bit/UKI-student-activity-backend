const pool = require("../config/db");

class TaskSubmission {
  static async submit(data) {
    const {
      studentId,
      taskId,
      courseId,
      submissionText,
      submissionLink,
    } = data;

    return await pool.execute(
      `INSERT INTO task_submissions 
      (studentId,taskId,courseId,submissionText,submissionLink) 
      VALUES (?,?,?,?,?)`,
      [studentId, taskId, courseId, submissionText, submissionLink]
    );
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM task_submissions");
    return rows;
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.execute(
      "SELECT * FROM task_submissions WHERE studentId=?",
      [studentId]
    );
    return rows;
  }

  static async findByTask(taskId) {
    const [rows] = await pool.execute(
      "SELECT * FROM task_submissions WHERE taskId=?",
      [taskId]
    );
    return rows;
  }

  static async updateMarks(id, marks, feedback, resultStatus) {
    return await pool.execute(
      `UPDATE task_submissions 
       SET marks=?, feedback=?, resultStatus=? 
       WHERE id=?`,
      [marks, feedback, resultStatus, id]
    );
  }
}

module.exports = TaskSubmission;