const express = require("express");
const db = require("../db");
const router = express.Router();

// Add new appliance
router.post("/add", (req, res) => {
  const { user_id, name, purchase_date } = req.body;

  // Validation
  if (!user_id || !name || !purchase_date) {
    return res.status(400).json({
      success: false,
      message: "User ID, name, and purchase date are required"
    });
  }

  db.query(
    "INSERT INTO appliances (user_id, name, purchase_date) VALUES (?, ?, ?)",
    [user_id, name, purchase_date],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to add appliance"
        });
      }

      res.json({
        success: true,
        message: "Appliance added successfully",
        appliance_id: result.insertId
      });
    }
  );
});

// Get appliances for a user
router.get("/:user_id", (req, res) => {
  const { user_id } = req.params;

  if (!user_id) {
    return res.status(400).json({
      success: false,
      message: "User ID is required"
    });
  }

  db.query(
    "SELECT * FROM appliances WHERE user_id=?",
    [user_id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to fetch appliances"
        });
      }

      res.json({
        success: true,
        appliances: result
      });
    }
  );
});

// Update appliance
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, purchase_date } = req.body;

  if (!id || !name || !purchase_date) {
    return res.status(400).json({
      success: false,
      message: "ID, name, and purchase date are required"
    });
  }

  db.query(
    "UPDATE appliances SET name=?, purchase_date=? WHERE id=?",
    [name, purchase_date, id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to update appliance"
        });
      }

      res.json({
        success: true,
        message: "Appliance updated successfully"
      });
    }
  );
});

// Delete appliance
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Appliance ID is required"
    });
  }

  db.query(
    "DELETE FROM appliances WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to delete appliance"
        });
      }

      res.json({
        success: true,
        message: "Appliance deleted successfully"
      });
    }
  );
});

module.exports = router;
