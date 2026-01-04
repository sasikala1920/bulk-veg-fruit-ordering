const express = require("express");
const router = express.Router();

const products = [
  { id: 1, name: "Tomato", price: 20 },
  { id: 2, name: "Potato", price: 25 },
  { id: 3, name: "Onion", price: 30 },
  { id: 4, name: "Apple", price: 120 }
];

router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;
