import { pool } from "../db/pool";
import { Request, Response } from "express";

export async function placeOrder(req: Request, res: Response) {
  const userId = Number(req.params.id);
  const { items, address, note } = req.body as {
    items: { product_id: number; quantity: number }[];
    address?: string;
    note?: string;
  };

  if (!userId || !items?.length) {
    return res.status(400).json({ message: "Datos incompletos" });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [orderResult]: any = await conn.query(
      `INSERT INTO orders (user_id, address, note) VALUES (?, ?, ?)`,
      [userId, address || null, note || null]
    );
    const orderId = orderResult.insertId;

    for (const it of items) {
      const [prodRows]: any = await conn.query(
        `SELECT price FROM products WHERE id=?`,
        [it.product_id]
      );
      if (!prodRows.length) throw new Error("Producto inválido");

      const unit = Number(prodRows[0].price);
      await conn.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?,?,?,?)`,
        [orderId, it.product_id, it.quantity, unit]
      );
    }

    await conn.commit();
    res.status(201).json({ order_id: orderId });
  } catch (e: any) {
    await conn.rollback();
    res.status(500).json({ message: e.message });
  } finally {
    conn.release();
  }
}
