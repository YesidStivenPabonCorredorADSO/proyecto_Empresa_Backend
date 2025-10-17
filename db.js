// db.js

const mysql = require('mysql2');

// Configuración de la conexión a la base de datos
const pool = mysql.createPool({
    host: '127.0.0.1',                // <--- DEBE SER LA DIRECCIÓN DEL SERVIDOR
    user: 'root',
    password: '', 
    database: 'control_produccion', 
    port: 3306,                       // <--- DEBES INCLUIR EL CAMPO 'port' (opcional, pero recomendable)
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

module.exports = promisePool;