import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { pool } from "../db/pool";

// 🔧 Normaliza género para que siempre se guarde algo válido
function normalizeGender(g: string): "hombre" | "mujer" | "otro" {
  if (!g) return "otro";
  const val = g.toLowerCase();
  if (val.startsWith("h")) return "hombre";
  if (val.startsWith("m")) return "mujer";
  return "otro";
}

// 📌 Registro
export async function register(req: Request, res: Response) {
  try {
    const { name, email, gender, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const g = normalizeGender(gender);

    const [result]: any = await pool.query(
      "INSERT INTO users (name, email, gender, password_hash, created_at) VALUES (?, ?, ?, ?, NOW())",
      [name, email, g, hashed]
    );

    return res.json({ id: result.insertId, name, email, gender: g });
  } catch (e: any) {
    console.error("Error en registro:", e);
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }
    return res.status(500).json({ error: e.message || "Error en registro" });
  }
}

// 📌 Login
export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const [rows]: any = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (!rows.length) {
      return res.status(401).json({ error: "Usuario no encontrado" });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    return res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      gender: user.gender,
      created_at: user.created_at,
    });
  } catch (e: any) {
    console.error("Error en login:", e);
    return res.status(500).json({ error: e.message || "Error en login" });
  }
}

// 📌 Actualizar datos
export async function updateUser(req: Request, res: Response) {
  try {
    const { id } = req.params;
    let { name, email, gender, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const g = normalizeGender(gender);

    let query = "UPDATE users SET name=?, email=?, gender=? ";
    const params: any[] = [name, email, g];

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      query += ", password_hash=? ";
      params.push(hashed);
    }

    query += "WHERE id=?";
    params.push(Number(id));

    await pool.query(query, params);

    const [rows]: any = await pool.query(
      "SELECT id, name, email, gender, created_at FROM users WHERE id=?",
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    return res.json(rows[0]);
  } catch (e: any) {
    console.error("Error en update:", e);
    return res.status(500).json({ error: e.message || "Error al actualizar" });
  }
}
