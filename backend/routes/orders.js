const express = require("express");
const router = express.Router();
const db = require("../db/database");

router.post("/", (req, res) => {
  const { productName, quantity, buyerName, address } = req.body;

  db.run(
    `INSERT INTO orders (productName, quantity, buyerName, address, status)
     VALUES (?, ?, ?, ?, 'Pending')`,
    [productName, quantity, buyerName, address],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ orderId: this.lastID });
    }
  );
});

router.get("/:id", (req, res) => {
  db.get(
    "SELECT * FROM orders WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json(err);
      if (!row) return res.status(404).json({ message: "Order not found" });
      res.json(row);
    }
  );
});

module.exports = router;
