const companyModel = require('../models/company.model.js');
const userModel = require('../models/user.model.js');
const jwt = require('jsonwebtoken');

// ⚠️ Usar la misma clave para re-firmar el token después de la actualización
const JWT_SECRET = 'TU_CLAVE_SECRETA_SUPER_SEGURA_2025_ABCDE'; 

/**
 * Permite a un usuario (recién registrado) crear su primera empresa.
 */
async function createCompanyAndAssignUser(req, res) {
    // El middleware ya adjuntó la información decodificada del token a req.user
    const userId = req.user.userId; 
    const { nombre, nit, direccion } = req.body;

    // A. Validar que el usuario no tenga ya una empresa asignada
    if (req.user.empresaId) {
        return res.status(400).json({ error: "Este usuario ya está asociado a una empresa." });
    }

    // B. Validación de datos de la empresa
    if (!nombre || !nit || !direccion) {
        return res.status(400).json({ error: "Faltan campos obligatorios para crear la empresa (nombre, nit, dirección)." });
    }

    try {
        // C. 1. DELEGAR: Crear la empresa
        const companyId = await companyModel.createCompany({ nombre, nit, direccion });

        // D. 2. DELEGAR: Asignar el ID de la empresa al usuario
        await userModel.updateCompanyId(userId, companyId);
        
        // E. 3. Regenerar el token JWT con el nuevo ID de empresa
        const newTokenPayload = {
            userId: userId,
            email: req.user.email,
            empresaId: companyId, // ¡Ahora tiene valor!
            rolId: req.user.rolId
        };
        const newToken = jwt.sign(newTokenPayload, JWT_SECRET, { expiresIn: '1h' });

        // F. Respuesta de éxito
        return res.status(201).json({
            mensaje: "Empresa creada y asignada al usuario exitosamente.",
            empresaId: companyId,
            token: newToken // Se envía el nuevo token
        });

    } catch (error) {
        console.error('Error al crear y asignar empresa:', error);
        // Manejo de error de duplicidad de NIT
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "El NIT ya está registrado." });
        }
        return res.status(500).json({ error: "Fallo interno del servidor al crear la empresa." });
    }
}

module.exports = {
    createCompanyAndAssignUser
};