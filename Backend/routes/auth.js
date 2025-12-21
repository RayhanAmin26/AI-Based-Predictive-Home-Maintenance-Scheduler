const express = require("express");
const db = require("../db");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password, role } = req.body;
  db.query(
    "SELECT * FROM users WHERE email=? AND password=? AND role=?",
    [email, password, role],
    (err, result) => {
      if (result.length > 0)
        res.json({ success: true, role });
      else
        res.json({ success: false });
    }
  );
});

module.exports = router;
