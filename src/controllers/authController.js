const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const generarToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { 
        expiresIn: process.env.JWT_EXPIRES_IN || '1h' 
    })
}

const registro = async (req, res) => {
    const { nombre, email, password } = req.body ?? {}

    try {
        const usuario = await Usuario.create({ nombre, email, password })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email },
            token: generarToken(usuario._id)
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'El correo ya está registrado' })
        }
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(e => e.message)
            return res.status(400).json({ error: errores.join(', ') })
        }
        res.status(500).json({ error: 'Error registrando el usuario' })
    }
}

const login = async (req, res) => {
    const { email, password } = req.body ?? {}

    if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' })
    }

    try {
        const usuario = await Usuario.findOne({ email: email.toLowerCase() }).select('+password')
        if (!usuario || !(await usuario.compararPassword(password))) {
            return res.status(401).json({ error: 'Credenciales incorrectas' })
        }

        res.json({
            mensaje: 'Inicio de sesión exitoso',
            usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email },
            token: generarToken(usuario._id)
        })
    } catch (error) {
        res.status(500).json({ error: 'Error iniciando sesión' })
    }
}

const perfil = (req, res) => {
    res.json(req.usuario)
}

module.exports = { registro, login, perfil }
