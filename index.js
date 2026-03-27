const express = require("express");
const cors = require("cors");
const products = require("./data");

const app = express();
app.use(cors());

app.get("/search", (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let result = [...products];

  // 🔍 Product name filter (case-insensitive)
  if (q) {
    result = result.filter(item =>
      item.name.toLowerCase().includes(q.toLowerCase())
    );
  }

  // 📂 Category filter
  if (category) {
    result = result.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  // 💰 Price filter
  if (minPrice) {
    result = result.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter(item => item.price <= Number(maxPrice));
  }

  // ❌ Invalid price range
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: "Invalid price range" });
  }

  res.json(result);
});

app.listen(5000, () => console.log("Server running on port 5000"));