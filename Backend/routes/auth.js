const express = require("express");
const db = require("../db");
const router = express.Router();

// Login endpoint
router.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  // Validation
  if (!email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: "Email, password, and role are required"
    });
  }

  db.query(
    "SELECT * FROM users WHERE email=? AND password=? AND role=?",
    [email, password, role],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Database error occurred"
        });
      }

      if (result.length > 0) {
        res.json({
          success: true,
          role,
          user: {
            id: result[0].id,
            email: result[0].email,
            role: result[0].role
          }
        });
      } else {
        res.status(401).json({
          success: false,
          message: "Invalid credentials"
        });
      }
    }
  );
});

// Register endpoint (placeholder for future implementation)
router.post("/register", (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  // TODO: Add password hashing before storing
  // TODO: Check if email already exists

  db.query(
    "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
    [email, password, role],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Registration failed"
        });
      }

      res.json({
        success: true,
        message: "Registration successful"
      });
    }
  );
});

module.exports = router;
