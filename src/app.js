require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Productos')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

// conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a la BD'))
    .catch((error) => console.error('Error al conectar a la BD:', error))

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos', error })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ mensaje: 'ID de producto no válido' })
    }
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el producto', error })
    }
})

// ============================================================
// PRÁCTICA 7: Completa los siguientes métodos de la API
// ============================================================

// POST /productos - Crear nuevo producto
app.post('/productos', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ mensaje: 'ID de producto no válido' })
    }
    const { nombre, descripcion, precio } = req.body
    const precioNumerico = parseFloat(precio)

    if (!nombre || !descripcion || precio == null || isNaN(precioNumerico)) {
        return res.status(400).json({ mensaje: 'Faltan datos del producto o el precio no es válido' })
    }

    try {
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: precioNumerico
        })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Datos del producto no válidos', error })
        }
        res.status(500).json({ mensaje: 'Error al crear el producto', error })
    }
})

// PUT /productos/:id - Actualizar producto
app.put('/productos/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ mensaje: 'ID de producto no válido' })
    }

    const { nombre, descripcion, precio } = req.body
    const precioNumerico = parseFloat(precio)

    if (!nombre || !descripcion || precio === undefined || isNaN(precioNumerico)) {
        return res.status(400).json({ mensaje: 'Todos los campos son requeridos' })
    }

    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio: precioNumerico },
            { new: true, runValidators: true }
        )
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Datos del producto no válidos', error })
        }
        res.status(500).json({ mensaje: 'Error al actualizar el producto', error })
    }
})

// DELETE /productos/:id - Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ mensaje: 'ID de producto no válido' })
    }

    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el producto', error })
    }
})

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`)
})
