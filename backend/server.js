const express = require("express");
const cors = require("cors");   // <-- CORS
const productsRoute = require("./routes/products");
const ordersRoute = require("./routes/orders");
const adminRoute = require("./routes/admin");

const app = express();

app.use(cors());  // <-- enable CORS for all domains
app.use(express.json());

app.use("/products", productsRoute);
app.use("/orders", ordersRoute);
app.use("/admin", adminRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
