const express = require('express');
const verificarToken = require('../middlewares/auth');
const { getProductos, getProductoById, crearProducto, updateProducto, actualizarParcialProducto, deleteProducto } = require('../controllers/productoController');

const router = express.Router();

// Rutas publicas (consultar)
router.get('/', getProductos);
router.get('/:id', getProductoById);

// Rutas protegidas (requieren token)
router.post('/', verificarToken, crearProducto);
router.put('/:id', verificarToken, updateProducto);
router.patch('/:id', verificarToken, actualizarParcialProducto);
router.delete('/:id', verificarToken, deleteProducto);

module.exports = router;
