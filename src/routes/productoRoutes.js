const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const { getProductos, getProductoById, createProducto, updateProducto, deleteProducto } = require('../controllers/productoController');

const router = express.Router();

// Rutas publicas (consultar)
router.get('/', getProductos);
router.get('/:id', getProductoById);

// Rutas protegidas (requieren token)
router.post('/', verificarToken, createProducto);
router.put('/:id', verificarToken, updateProducto);
router.patch('/:id', verificarToken, actualizarParcialProducto);
router.delete('/:id', verificarToken, deleteProducto);

module.exports = router;
