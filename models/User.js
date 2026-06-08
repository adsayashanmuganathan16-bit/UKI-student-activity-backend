const pool = require("../config/db");

class User {
  static async create(data) {
    const { name, email, password, role } = data;

    return await pool.execute(
      "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
      [name, email, password, role || "student"]
    );
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute(
      "SELECT * FROM users WHERE email=?",
      [email]
    );
    return rows[0];
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM users");
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      "SELECT * FROM users WHERE id=?",
      [id]
    );
    return rows[0];
  }

  static async update(id, data) {
    const { name, phone, address, batch } = data;

    return await pool.execute(
      "UPDATE users SET name=?,phone=?,address=?,batch=? WHERE id=?",
      [name, phone, address, batch, id]
    );
  }

  static async delete(id) {
    return await pool.execute(
      "DELETE FROM users WHERE id=?",
      [id]
    );
  }
}

module.exports = User;