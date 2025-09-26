import { pool } from "../db/pool";
import { Request, Response } from "express";

export async function recommendForUser(req: Request, res: Response) {
  const userId = Number(req.params.usuario);

  const [prefs]: any = await pool.query(
    `
    SELECT p.category_id, COUNT(*) cnt
    FROM orders o
    JOIN order_items oi ON oi.order_id = o.id
    JOIN products p ON p.id = oi.product_id
    WHERE o.user_id = ?
    GROUP BY p.category_id
    ORDER BY cnt DESC
    LIMIT 2
    `,
    [userId]
  );

  if (!prefs.length) {
    const [pop]: any = await pool.query(
      `
      SELECT id, name, price, thumbnail, rating
      FROM products
      ORDER BY RAND() LIMIT 12
      `
    );
    return res.json(pop.map((p: any) => ({
      ...p,
      price: Number(p.price),
      rating: Number(p.rating)
    })));
  }

  const catIds = prefs.map((r: any) => r.category_id);
  const [rows]: any = await pool.query(
    `
    SELECT id, name, price, thumbnail, rating
    FROM products
    WHERE category_id IN (?)
    ORDER BY RAND()
    LIMIT 12
    `,
    [catIds]
  );

  res.json(rows.map((p: any) => ({
    ...p,
    price: Number(p.price),
    rating: Number(p.rating)
  })));
}
