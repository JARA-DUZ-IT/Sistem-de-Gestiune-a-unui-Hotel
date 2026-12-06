import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaRezervare } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix. In Etapa 11 este inlocuit cu id-ul din token.
const DEMO_USER_ID = 1;

const SELECT_REZERVARE = `
  SELECT r.id, r.titlu, r.efectuat, r.tip, r.pachet_id,
         p.nume AS pachet_nume, r.created_at
  FROM rezervari r
  LEFT JOIN pachete p ON p.id = r.pachet_id
`;

function mapRezervare(row) {
  return { ...row, efectuat: Boolean(row.efectuat) };
}

async function getRezervare(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_REZERVARE} WHERE r.id = ? AND r.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapRezervare(rows[0]) : null;
}

async function loadRezervare(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }

  const rezervare = await getRezervare(id, DEMO_USER_ID);
  if (!rezervare) {
    res.status(404).json({ error: "Rezervarea nu exista" });
    return null;
  }

  return rezervare;
}

// GET /rezervari
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_REZERVARE} WHERE r.user_id = ? ORDER BY r.efectuat ASC, r.created_at DESC, r.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapRezervare));
});

// GET /rezervari/:id
router.get("/:id", async (req, res) => {
  const rezervare = await loadRezervare(req, res);
  if (rezervare) res.json(rezervare);
});

// POST /rezervari
router.post("/", async (req, res) => {
  const { erori, date } = valideazaRezervare(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO rezervari (user_id, pachet_id, titlu, efectuat, tip)
     VALUES (?, ?, ?, ?, ?)`,
    [DEMO_USER_ID, date.pachet_id, date.titlu, date.efectuat, date.tip]
  );

  res.status(201).json(await getRezervare(result.insertId, DEMO_USER_ID));
});

// PATCH /rezervari/:id
router.patch("/:id", async (req, res) => {
  const rezervare = await loadRezervare(req, res);
  if (!rezervare) return;

  const { erori, date } = valideazaRezervare(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE rezervari SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), rezervare.id, DEMO_USER_ID]
  );

  res.json(await getRezervare(rezervare.id, DEMO_USER_ID));
});

// DELETE /rezervari/:id
router.delete("/:id", async (req, res) => {
  const rezervare = await loadRezervare(req, res);
  if (!rezervare) return;

  await pool.query("DELETE FROM rezervari WHERE id = ? AND user_id = ?", [
    rezervare.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;