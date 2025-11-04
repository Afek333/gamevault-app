import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: process.env.PGPORT || 5432,
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD || "postgres",
  database: process.env.PGDATABASE || "postgres",
});

app.get("/health", async (_req, res) => {
  try {
    const r = await pool.query("SELECT 1 as ok");
    res.json({ status: "ok", db: r.rows[0].ok === 1 });
  } catch (e) {
    res.status(500).json({ status: "error", error: e.message });
  }
});

app.get("/games", async (_req, res) => {
  try {
    const r = await pool.query(
      "SELECT id, title, platform, controller_support, summary FROM games ORDER BY id DESC LIMIT 50"
    );
    res.json(r.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/games", async (req, res) => {
  try {
    const { title, platform, controller_support = false, summary = null } = req.body;
    const r = await pool.query(
      "INSERT INTO games (title, platform, controller_support, summary) VALUES ($1,$2,$3,$4) RETURNING *",
      [title, platform, controller_support, summary]
    );
    res.status(201).json(r.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Backend listening on port ${port}`));
