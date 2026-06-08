const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { username, email, password, role, phone, address, batch, status } = req.body;
  try {
    const [existingUser] = await pool.execute("SELECT id FROM users WHERE email = ?", [email]);
    if (existingUser.length > 0) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.execute(
      "INSERT INTO users (username, email, password, role, phone, address, batch, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [username, email, hashedPassword, role || 'student', phone, address, batch, status]
    );
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.execute("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    
    const isMatch = await bcrypt.compare(password, rows[0].password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: rows[0].id, role: rows[0].role }, 
      process.env.JWT_SECRET || "your_secret_key", 
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", userId: rows[0].id, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getProfile = async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await pool.execute("SELECT id, username, email, role FROM users WHERE id = ?", [userId]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { register, login, getProfile };