const authService = require('../services/auth.service');

// REGISTER
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Solo valida que lleguen los campos
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    // Delega toda la lógica al service
    const result = await authService.register(name, email, password, role);
    res.status(201).json(result);

  } catch (err) {
    // Si el service lanza un error lo capturamos aquí
    if (err.message === 'El email ya está registrado') {
      return res.status(409).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    const result = await authService.login(email, password);
    res.json(result);

  } catch (err) {
    if (err.message === 'Credenciales inválidas') {
      return res.status(401).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};