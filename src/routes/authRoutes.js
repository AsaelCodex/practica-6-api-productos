const express = require('express');
const verificarToken = require('../middlewares/auth.middleware');
const { registro, login, perfil } = require('../controllers/authController');

const router = express.Router();

router.post('/registro', registro);
router.post('/login', login);
router.get('/perfil', verificarToken, perfil);

module.exports = router;