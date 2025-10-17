const jwt = require('jsonwebtoken');

// ⚠️ Usa la misma clave secreta definida en auth.controller.js
const JWT_SECRET = 'TU_CLAVE_SECRETA_SUPER_SEGURA_2025_ABCDE'; 

/**
 * Middleware para verificar si un usuario está autenticado y decodificar su token.
 */
function verifyToken(req, res, next) {
    // 1. Obtener el token del encabezado (Header) de la solicitud
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado.' });
    }

    // El formato es generalmente "Bearer <token>"
    const token = authHeader.split(' ')[1]; 
    if (!token) {
        return res.status(401).json({ error: 'Formato de token inválido.' });
    }

    try {
        // 2. Verificar y decodificar el token
        const decoded = jwt.verify(token, JWT_SECRET);

        // 3. Adjuntar la información del usuario al objeto de solicitud (req)
        // Esto permite acceder a userId, email, empresaId, etc., en las rutas siguientes
        req.user = decoded; 

        // 4. Continuar con la ejecución de la siguiente función (el controlador de la ruta)
        next(); 

    } catch (error) {
        console.error('Error al verificar el token:', error.message);
        // Maneja tokens expirados o inválidos
        return res.status(403).json({ error: 'Token inválido o expirado.' });
    }
}

module.exports = verifyToken;
