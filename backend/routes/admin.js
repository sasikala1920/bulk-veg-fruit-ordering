const express = require("express");
const router = express.Router();
const db = require("../db/database");

router.get("/orders", (req, res) => {
  db.all("SELECT * FROM orders", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

router.put("/orders/:id", (req, res) => {
  db.run(
    "UPDATE orders SET status='Delivered' WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ message: "Order Delivered" });
    }
  );
});

module.exports = router;
