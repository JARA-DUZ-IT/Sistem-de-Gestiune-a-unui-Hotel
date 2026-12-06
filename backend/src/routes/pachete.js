import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /pachete
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT id, nume FROM pachete ORDER BY nume");
  res.json(rows);
});

export default router;