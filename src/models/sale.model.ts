import pool from "../config/db.js";

// GET /api/sales
export async function getAllSales() {
  const result = await pool.query(`
    SELECT
      s.id_sales,
      s.created_at,
      s.id_customrs,
      c.nombre AS customer_name,
      s.id_products,
      p.nombre AS product_name
    FROM sales s
    INNER JOIN customrs c
      ON s.id_customrs = c.id_customrs
    INNER JOIN products p
      ON s.id_products = p.id_products
    ORDER BY s.id_sales
  `);

  return result.rows;
}

// GET /api/sales/:id
export async function getSaleById(id: string) {
  const result = await pool.query(`
    SELECT
      s.id_sales,
      s.created_at,
      s.id_customrs,
      c.nombre AS customer_name,
      s.id_products,
      p.nombre AS product_name
    FROM sales s
    INNER JOIN customrs c
      ON s.id_customrs = c.id_customrs
    INNER JOIN products p
      ON s.id_products = p.id_products
    WHERE s.id_sales = $1
  `, [id]);

  if (result.rows.length === 0) return null;

  return result.rows[0];
}

// POST /api/sales
export async function insertSale(
  id_customrs: number,
  id_products: number
) {
  const result = await pool.query(
    `INSERT INTO sales (id_customrs, id_products)
     VALUES ($1, $2)
     RETURNING *`,
    [id_customrs, id_products]
  );

  return result.rows[0];
}