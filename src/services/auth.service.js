const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const authDB = require('../db/auth.db');

// Lógica de registro
const register = async (name, email, password, role) => {

  // 1. Verificar que el email no exista
  const existing = await authDB.findByEmail(email);
  if (existing) {
    throw new Error('El email ya está registrado');
  }

  // 2. Hashear la contraseña
  const password_hash = await bcrypt.hash(password, 10);

  // 3. Insertar en la BD
  const user = await authDB.insert(name, email, password_hash, role);

  // 4. Generar token JWT
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { token, user };
};

// Lógica de login
const login = async (email, password) => {

  // 1. Buscar usuario
  const user = await authDB.findByEmail(email);
  if (!user) {
    throw new Error('Credenciales inválidas');
  }

  // 2. Verificar contraseña
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new Error('Credenciales inválidas');
  }

  // 3. Generar token
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  // 4. Omitir password_hash de la respuesta
  const { password_hash, ...userSafe } = user;

  return { token, user: userSafe };
};

module.exports = { register, login };