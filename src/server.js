require("dotenv").config();

const cors = require("cors");
const express = require("express");
const db = require("./db");

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    await db.query("select 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(503).json({ status: "degraded", database: "unavailable" });
  }
});

app.get("/api/products", async (req, res, next) => {
  try {
    const result = await db.query(
      `select id, name, category, price::float, rating::float, description, image_url
       from products
       order by id asc`
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

app.post("/api/orders", async (req, res, next) => {
  try {
    const { customerName, items } = req.body;
    if (!customerName || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "customerName and items are required" });
    }

    const result = await db.query(
      "insert into orders (customer_name, items) values ($1, $2) returning id, customer_name, items, created_at",
      [customerName, JSON.stringify(items)]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
  console.log(`Ecommerce API listening on port ${port}`);
});
