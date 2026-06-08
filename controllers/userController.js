const pool = require("../config/db");

// 1. அனைத்து பயனர்களைப் பெற
exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT id, username, email, role, phone, address, batch, status, createdAt FROM users");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
};

// 2. ஒரு பயனரை ID மூலம் பெற
exports.getUserById = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT id, username, email, role, phone, address, batch, status, createdAt FROM users WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err.message });
  }
};

// 3. பயனர் தகவலைப் புதுப்பிக்க (Update)
exports.updateUser = async (req, res) => {
  // முக்கியம்: இங்கே 'name' என்பதற்குப் பதில் 'username' என்று இருக்க வேண்டும்
  const { username, email, phone, address, batch, role, status } = req.body;
  const userId = req.params.id;

  try {
    // SQL குவெரியிலும் 'username' என்றே குறிப்பிடவும்
    const updateQuery = `
      UPDATE users 
      SET username = ?, email = ?, phone = ?, address = ?, batch = ?, role = ?, status = ? 
      WHERE id = ?
    `;
    
    const [result] = await pool.execute(updateQuery, [
      username, email, phone, address, batch, role, status, userId
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

// 4. பயனரை நீக்க (Delete)
exports.deleteUser = async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM users WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
};