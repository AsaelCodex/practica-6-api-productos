const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Verifica el token enviado en el header: Authorization: Bearer <token>
const verificarToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token no proporcionado' })
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const usuario = await Usuario.findById(payload.id)
        if (!usuario) {
            return res.status(401).json({ message: 'Usuario no encontrado' })
        }

        req.usuario = usuario; // disponible en los controladores
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' })
    }
}

module.exports = verificarToken