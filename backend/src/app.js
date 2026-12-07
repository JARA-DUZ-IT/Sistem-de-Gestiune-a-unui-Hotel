import express from "express";
import cors from "cors";
import rezervariRouter from "./routes/rezervari.js";
import pacheteRouter from "./routes/pachete.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
// Tot ce e sub /rezervari cere un token valid
app.use("/rezervari", requireAuth, rezervariRouter);
app.use("/pachete", pacheteRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu exista" });
});

app.use((err, req, res, next) => {
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Pachetul nu exista" });
  }

  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? "Eroare interna" : err.message,
  });
});

export default app;