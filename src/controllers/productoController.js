const mongoose = require('mongoose')
const Producto = require('../models/Producto')

const idInvalido = (id, res) => {
    if (!mongoose.isValidObjectId(id)) {
        res.status(400).json({ error: 'El id no es válido' })
        return true
    }
    return false
}

const manejarError = (error, res, mensaje) => {
    if (error.name === 'ValidationError') {
        const errores = Object.values(error.errors).map(e => e.message)
        return res.status(400).json({ error: errores.join(', ') })
    }
    res.status(500).json({ error: mensaje || 'Error del servidor' })
}

const getProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        manejarError(error, res, 'Error al consultar los productos')
    }
}

const getProductoById = async (req, res) => {
    const { id } = req.params
    if (idInvalido(id, res)) return

    try {
        const producto = await Producto.findById(id)
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        manejarError(error, res, 'Error al consultar el producto')
    }
}

const crearProducto = async (req, res) => {
    const { nombre, descripcion, precio } = req.body ?? {}

    try {
        const producto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(producto)
    } catch (error) {
        manejarError(error, res, 'Error guardando el producto')
    }
}

const updateProducto = async (req, res) => {
    const { id } = req.params
    if (idInvalido(id, res)) return

    const { nombre, precio, descripcion } = req.body ?? {}
    if (nombre === undefined || descripcion === undefined || precio === undefined) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' })
    }

    try {
        const producto = await Producto.findById(id)
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        producto.set({ nombre, precio, descripcion })
        await producto.save()
        res.json(producto)
    } catch (error) {
        manejarError(error, res, 'Error actualizando el producto')
    }
}

const actualizarParcialProducto = async (req, res) => {
    const { id } = req.params
    if (idInvalido(id, res)) return

    const { nombre, precio, descripcion } = req.body ?? {}
    try {
        const producto = await Producto.findById(id)
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        if (nombre !== undefined) producto.nombre = nombre
        if (precio !== undefined) producto.precio = precio
        if (descripcion !== undefined) producto.descripcion = descripcion

        await producto.save()
        res.json(producto)
    } catch (error) {
        manejarError(error, res, 'Error actualizando el producto')
    }
}

const deleteProducto = async (req, res) => {
    const { id } = req.params
    if (idInvalido(id, res)) return

    try {
        const producto = await Producto.findByIdAndDelete(id)
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }
        res.json({ message: 'Producto eliminado correctamente', producto })
    } catch (error) {
        manejarError(error, res, 'Error eliminando el producto')
    }
}

module.exports = {
    getProductos,
    getProductoById,
    crearProducto,
    updateProducto,
    actualizarParcialProducto,
    deleteProducto
}