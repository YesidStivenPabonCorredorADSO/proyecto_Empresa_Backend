const db = require('../../db');

/**
 * Inserta una nueva empresa y devuelve su ID.
 * @param {object} companyData - Datos de la empresa (nombre, nit, direccion).
 * @returns {Promise<number>} - El ID de la empresa recién creada.
 */
async function createCompany(companyData) {
    const sql = 'INSERT INTO empresa (nombre, nit, direccion) VALUES (?, ?, ?)';
    const [result] = await db.query(sql, [
        companyData.nombre, 
        companyData.nit, 
        companyData.direccion
    ]);
    return result.insertId;
}

module.exports = {
    createCompany
};
