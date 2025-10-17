const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth.middleware'); // 👈 Importamos el middleware
const companyController = require('../controllers/company.controller');

// La ruta POST para crear la empresa.
// ⚠️ Usamos el middleware verifyToken para PROTEGER esta ruta.
router.post('/', verifyToken, companyController.createCompanyAndAssignUser);

module.exports = router;
