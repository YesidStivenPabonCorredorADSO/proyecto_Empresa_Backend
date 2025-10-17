const express = require('express');
const router = express.Router();
// Importamos el controlador donde reside toda la lógica (hashing, JWT, respuestas)
const authController = require('../controllers/auth.controller.js'); 

// =========================================================
// RUTAS PÚBLICAS DE AUTENTICACIÓN
// El prefijo '/api/auth' se define en server.js
// =========================================================

/**
 * Ruta para registrar un nuevo usuario.
 * POST /api/auth/registro
 */
router.post('/registro', authController.registro);

/**
 * Ruta para iniciar sesión.
 * POST /api/auth/login
 */
router.post('/login', authController.login);


// Exportamos el router para que el archivo principal (server.js) lo pueda usar
module.exports = router;