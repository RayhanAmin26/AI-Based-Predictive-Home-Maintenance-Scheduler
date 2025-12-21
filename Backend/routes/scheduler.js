const express = require("express");
const db = require("../db");
const router = express.Router();

// Add new schedule
router.post("/add", (req, res) => {
  const { appliance_id, schedule_date, status } = req.body;

  // Validation
  if (!appliance_id || !schedule_date) {
    return res.status(400).json({
      success: false,
      message: "Appliance ID and schedule date are required"
    });
  }

  const scheduleStatus = status || "Pending";

  db.query(
    "INSERT INTO schedules (appliance_id, schedule_date, status) VALUES (?, ?, ?)",
    [appliance_id, schedule_date, scheduleStatus],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to create schedule"
        });
      }

      res.json({
        success: true,
        message: "Schedule created successfully",
        schedule_id: result.insertId
      });
    }
  );
});

// Get schedules for an appliance
router.get("/appliance/:appliance_id", (req, res) => {
  const { appliance_id } = req.params;

  if (!appliance_id) {
    return res.status(400).json({
      success: false,
      message: "Appliance ID is required"
    });
  }

  db.query(
    "SELECT * FROM schedules WHERE appliance_id=? ORDER BY schedule_date DESC",
    [appliance_id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to fetch schedules"
        });
      }

      res.json({
        success: true,
        schedules: result
      });
    }
  );
});

// Get all schedules
router.get("/all", (req, res) => {
  db.query(
    "SELECT s.*, a.name as appliance_name FROM schedules s JOIN appliances a ON s.appliance_id = a.id ORDER BY s.schedule_date DESC",
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to fetch schedules"
        });
      }

      res.json({
        success: true,
        schedules: result
      });
    }
  );
});

// Update schedule status
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { status, schedule_date } = req.body;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Schedule ID is required"
    });
  }

  let query = "UPDATE schedules SET ";
  let params = [];

  if (status) {
    query += "status=?";
    params.push(status);
  }

  if (schedule_date) {
    if (params.length > 0) query += ", ";
    query += "schedule_date=?";
    params.push(schedule_date);
  }

  query += " WHERE id=?";
  params.push(id);

  db.query(query, params, (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to update schedule"
      });
    }

    res.json({
      success: true,
      message: "Schedule updated successfully"
    });
  });
});

// Delete schedule
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Schedule ID is required"
    });
  }

  db.query(
    "DELETE FROM schedules WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to delete schedule"
        });
      }

      res.json({
        success: true,
        message: "Schedule deleted successfully"
      });
    }
  );
});

module.exports = router;
