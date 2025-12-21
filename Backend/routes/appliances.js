const express = require("express");
const db = require("../db");
const router = express.Router();

router.post("/add", (req, res) => {
  const { user_id, name, purchase_date } = req.body;
  db.query(
    "INSERT INTO appliances VALUES (NULL,?,?,?)",
    [user_id, name, purchase_date],
    () => res.json({ success: true })
  );
});

router.get("/:user_id", (req, res) => {
  db.query(
    "SELECT * FROM appliances WHERE user_id=?",
    [req.params.user_id],
    (err, result) => res.json(result)
  );
});

module.exports = router;
