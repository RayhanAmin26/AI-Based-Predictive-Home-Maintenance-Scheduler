const express = require("express");
const db = require("../db");
const router = express.Router();

router.post("/add", (req, res) => {
  const { appliance_id, schedule_date } = req.body;
  db.query(
    "INSERT INTO schedules VALUES (NULL,?,?,?)",
    [appliance_id, schedule_date, "Pending"],
    () => res.json({ success: true })
  );
});

module.exports = router;
