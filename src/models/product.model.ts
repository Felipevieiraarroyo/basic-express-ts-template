import pool from "../config/db.js";

// GET /api/menu
export async function getAllProducts() {
  const result = await pool.query(
    "SELECT * FROM products"
  );

  return result.rows;
}

// GET /api/menu/:id
export async function getProductById(id: string) {
  const result = await pool.query(
    "SELECT * FROM products WHERE id_products = $1",
    [id]
  );

  if (result.rows.length === 0) return null;

  return result.rows[0];
}

// POST /api/menu
export async function insertProduct(
  nombre: string,
  cantidad: number,
  precio: number
) {
  const result = await pool.query(
    `INSERT INTO products (nombre, cantidad, precio)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [nombre, cantidad, precio]
  );

  return result.rows[0];
}

// PUT /api/menu/:id
export async function updateProduct(
  id: string,
  nombre: string,
  cantidad: number,
  precio: number
) {
  const result = await pool.query(
    `UPDATE products
     SET nombre = $1, cantidad = $2, precio = $3
     WHERE id_products = $4
     RETURNING *`,
    [nombre, cantidad, precio, id]
  );

  if (result.rows.length === 0) return null;

  return result.rows[0];
}