const db = require('../../db'); // 👈 Importamos la conexión a la base de datos

/**
 * Inserta un nuevo usuario en la base de datos (Usado en el Registro).
 *
 * @param {object} user - Objeto con los datos del usuario (ya hasheados).
 * @returns {Promise<number>} - El ID del nuevo usuario (insertId).
 */
async function createUser(user) {
    // Consulta SQL para insertar los campos obligatorios
    // id_empresa_fk debe ser NULLable en la BD
    const sql = 'INSERT INTO usuarios (nombre_completo, correo, contrasena, telefono, id_estado_fk, id_rol_fk) VALUES (?, ?, ?, ?, ?, ?)';
    
    // Ejecución de la consulta con los datos recibidos del controlador
    const [result] = await db.query(sql, [
        user.nombre, 
        user.email, 
        user.hashedPassword, 
        user.telefono, 
        user.estadoId, 
        user.rolId
    ]);

    return result.insertId;
}

/**
 * Busca un usuario por su correo electrónico (Usado en el Login).
 *
 * @param {string} email - Correo del usuario a buscar.
 * @returns {Promise<object|null>} - Objeto usuario con campos clave o null.
 */
async function findUserByEmail(email) {
    // Seleccionamos los datos necesarios para la validación de login y el payload del token
    const [rows] = await db.query('SELECT id_usuario, contrasena, id_empresa_fk, id_rol_fk FROM usuarios WHERE correo = ?', [email]);
    return rows.length > 0 ? rows[0] : null;
}

/**
 * Actualiza el campo id_empresa_fk de un usuario (Usado después de crear la empresa).
 *
 * @param {number} userId - ID del usuario a actualizar.
 * @param {number} companyId - ID de la empresa a asignar.
 * @returns {Promise<void>}
 */
async function updateCompanyId(userId, companyId) {
    const sql = 'UPDATE usuarios SET id_empresa_fk = ? WHERE id_usuario = ?';
    await db.query(sql, [companyId, userId]);
}


module.exports = {
    createUser,
    findUserByEmail,
    updateCompanyId // Función clave para el flujo de la aplicación
};