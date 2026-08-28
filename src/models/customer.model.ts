import pool from "../config/db.js";

// GET /api/customers
export async function getAllCustomers() {
  const result = await pool.query(
    "SELECT * FROM customrs"
  );

  return result.rows;
}

// GET /api/customers/:id
export async function getCustomerById(id: string) {
  const result = await pool.query(
    "SELECT * FROM customrs WHERE id_customrs = $1",
    [id]
  );

  if (result.rows.length === 0) return null;

  return result.rows[0];
}

// POST /api/customers
export async function insertCustomer(
  nombre: string,
  email: string,
  phone_number: string
) {
  const result = await pool.query(
    `INSERT INTO customrs (nombre, email, phone_number)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [nombre, email, phone_number]
  );

  return result.rows[0];
}

// PUT /api/customers/:id
export async function updateCustomer(
  id: string,
  nombre: string,
  email: string,
  phone_number: string
) {
  const result = await pool.query(
    `UPDATE customrs
     SET nombre = $1, email = $2, phone_number = $3
     WHERE id_customrs = $4
     RETURNING *`,
    [nombre, email, phone_number, id]
  );

  if (result.rows.length === 0) return null;

  return result.rows[0];
}