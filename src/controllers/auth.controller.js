const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model.js');// 

// =========================================================
// 1. CONSTANTES DE LÓGICA Y SEGURIDAD (Definidas aquí)
// ... (resto del código)
// =========================================================
const SALT_ROUNDS = 10; 
// ⚠️ Asegúrate de cambiar esta clave secreta en un entorno real
const JWT_SECRET = 'TU_CLAVE_SECRETA_SUPER_SEGURA_2025_ABCDE'; 

// Constantes de catálogo para inserción por defecto
const ID_ESTADO_ACTIVO = 1;     
const ID_ROL_POR_DEFECTO = 3;   


// =========================================================
// 2. FUNCIÓN DE REGISTRO
// =========================================================
async function registro(req, res) {
    const { nombre, email, password, telefono } = req.body;

    // A. Validación de datos de entrada
    if (!nombre || !email || !password) {
        return res.status(400).json({ error: "Faltan campos obligatorios." });
    }

    try {
        // B. Lógica de seguridad: Hashear la contraseña
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // C. Prepara los datos para el Modelo
        const newUser = {
            nombre: nombre,
            email: email,
            hashedPassword: hashedPassword,
            telefono: telefono,
            estadoId: ID_ESTADO_ACTIVO, 
            rolId: ID_ROL_POR_DEFECTO   
        };

        // D. DELEGA la inserción de datos al Modelo
        // El modelo devuelve el ID del nuevo usuario
        const userId = await userModel.createUser(newUser);
        
        // E. Generar Token JWT (Lógica de sesión)
        const token = jwt.sign({ userId: userId, email: email, empresaId: null }, JWT_SECRET, { expiresIn: '1h' });

        // F. Respuesta HTTP de éxito
        return res.status(201).json({ 
            mensaje: "Registro exitoso. Inicie sesión para crear su empresa.",
            userId: userId,
            token: token
        });

    } catch (error) {
        console.error('Error al registrar usuario:', error);
        // Manejo de errores específicos (ej. duplicidad)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "El correo electrónico ya está registrado." });
        }
        return res.status(500).json({ error: "Fallo interno del servidor al procesar el registro." });
    }
}


// =========================================================
// 3. FUNCIÓN DE LOGIN
// =========================================================
async function login(req, res) {
    const { email, password } = req.body;

    // A. Validación de datos de entrada
    if (!email || !password) {
        return res.status(400).json({ error: "Faltan correo y/o contraseña." });
    }

    try {
        // B. DELEGA la búsqueda del usuario al Modelo
        const user = await userModel.findUserByEmail(email);
        
        if (!user) {
            return res.status(401).json({ error: "Correo o contraseña incorrectos." });
        }

        // C. Lógica de seguridad: Comparar la contraseña hasheada
        const isMatch = await bcrypt.compare(password, user.contrasena);

        if (!isMatch) {
            return res.status(401).json({ error: "Correo o contraseña incorrectos." });
        }

        // D. Generar Token JWT (Lógica de sesión)
        const tokenPayload = {
            userId: user.id_usuario,
            email: email,
            empresaId: user.id_empresa_fk, // Devuelve el ID de la empresa (puede ser NULL)
            rolId: user.id_rol_fk
        };

        const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1h' });

        // E. Respuesta HTTP de éxito
        return res.status(200).json({
            mensaje: "Inicio de sesión exitoso.",
            token: token,
            userId: user.id_usuario,
            empresaId: user.id_empresa_fk 
        });

    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        return res.status(500).json({ error: "Fallo interno del servidor al iniciar sesión." });
    }
}


module.exports = {
    registro,
    login
};
