const express = require('express');
const db = require('../db');       
const cors = require('cors');

// 1. Importar Módulos de Rutas
const authRoutes = require('./routers/auth.routes.js');
const companyRoutes = require('./routers/company.routers.js');
const userModel = require('./models/user.model.js');


// 2. Inicializar la aplicación
const app = express();
const PORT = process.env.PORT || 3000;


// 3. Configurar Middlewares Globales
app.use(cors()); 
app.use(express.json()); 


// =========================================================
// 4. MAPEO DE RUTAS
// =========================================================

// Rutas de Autenticación: /api/auth/registro, /api/auth/login
app.use('/api/auth', authRoutes);

// Rutas de Empresa (Protegidas): /api/company
// Nota: Aquí se usa el middleware de autenticación dentro de company.routes.js
app.use('/api/company', companyRoutes); 


// 5. Ruta Raíz de Prueba
app.get('/', (req, res) => {
    res.send('Servidor de Control de Producción funcionando y organizado.');
});


// =========================================================
// 6. FUNCIÓN DE INICIALIZACIÓN
// =========================================================

const inicializarServidor = async () => {
    try {
        // Prueba de conexión
        await db.query('SELECT 1 + 1 AS solution');
        console.log('🔗 Conexión a MySQL exitosa.');
        
        // Iniciar el Servidor
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('❌ ERROR CRÍTICO: Fallo al conectar a la base de datos o iniciar el servidor.', error.message);
        process.exit(1);
    }
};

// Ejecutar la función para iniciar
inicializarServidor();