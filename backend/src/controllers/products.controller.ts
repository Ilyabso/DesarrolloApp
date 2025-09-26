import { pool } from "../db/pool";
import { Request, Response } from "express";

export async function getRanking(_req: Request, res: Response) {
  const [rows]: any = await pool.query(`
    SELECT p.id, p.name, p.price, p.thumbnail, COALESCE(SUM(oi.quantity),0) AS sold, p.rating
    FROM products p
    LEFT JOIN order_items oi ON oi.product_id = p.id
    GROUP BY p.id
    ORDER BY sold DESC
    LIMIT 10
  `);

  const products = rows.map((p: any) => ({
    ...p,
    price: Number(p.price),
    rating: Number(p.rating)
  }));

  res.json(products);
}

export async function getProducts(req: Request, res: Response) {
  const { category_id, subcategory_id, q, brand, min, max, sort } = req.query;

  const conditions: string[] = [];
  const params: any = {};

  if (category_id) { conditions.push("p.category_id = :category_id"); params.category_id = Number(category_id); }
  if (subcategory_id) { conditions.push("p.subcategory_id = :subcategory_id"); params.subcategory_id = Number(subcategory_id); }
  if (q) { conditions.push("(p.name LIKE :q OR p.description LIKE :q)"); params.q = `%${q}%`; }
  if (brand) { conditions.push("p.brand = :brand"); params.brand = String(brand); }
  if (min) { conditions.push("p.price >= :min"); params.min = Number(min); }
  if (max) { conditions.push("p.price <= :max"); params.max = Number(max); }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const order =
    sort === "price_asc" ? "ORDER BY p.price ASC" :
    sort === "price_desc" ? "ORDER BY p.price DESC" :
    sort === "new" ? "ORDER BY p.created_at DESC" :
    "ORDER BY p.id DESC";

  const [rows]: any = await pool.query(
    `
    SELECT p.id, p.name, p.price, p.thumbnail, p.rating, p.brand
    FROM products p
    ${where}
    ${order}
    LIMIT 60
    `,
    params
  );

  const products = rows.map((p: any) => ({
    ...p,
    price: Number(p.price),
    rating: Number(p.rating)
  }));

  res.json(products);
}

export async function getProductById(req: Request, res: Response) {
  const [rows]: any = await pool.query(
    `
    SELECT p.*, c.name AS category_name, sc.name AS subcategory_name
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    LEFT JOIN subcategories sc ON sc.id = p.subcategory_id
    WHERE p.id = :id
    `,
    { id: Number(req.params.id) }
  );

  if (!rows.length) return res.status(404).json({ message: "No encontrado" });

  const product = {
    ...rows[0],
    price: Number(rows[0].price),
    rating: Number(rows[0].rating)
  };

  const [images]: any = await pool.query(
    `SELECT url FROM product_images WHERE product_id = :id`,
    { id: Number(req.params.id) }
  );

  const [related]: any = await pool.query(
    `
    SELECT id, name, price, thumbnail, rating
    FROM products
    WHERE category_id = :cat AND id <> :id
    ORDER BY RAND()
    LIMIT 8
    `,
    { cat: rows[0].category_id, id: Number(req.params.id) }
  );

  const relatedClean = related.map((p: any) => ({
    ...p,
    price: Number(p.price),
    rating: Number(p.rating)
  }));

  const [reviews]: any = await pool.query(
    `
    SELECT r.id, r.rating, r.comment, u.name AS user_name, r.created_at
    FROM reviews r
    JOIN users u ON u.id = r.user_id
    WHERE r.product_id = :id
    ORDER BY r.created_at DESC
    LIMIT 20
    `,
    { id: Number(req.params.id) }
  );

  res.json({ product, images, related: relatedClean, reviews });
}
