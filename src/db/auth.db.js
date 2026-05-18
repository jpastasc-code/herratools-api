const pool = require('./client');

// Buscar usuario por email
const findByEmail = async (email) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1', [email]
  );
  return result.rows[0];
};

// Insertar nuevo usuario
const insert = async (name, email, password_hash, role) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, password_hash, role]
  );
  return result.rows[0];
};

module.exports = { findByEmail, insert };