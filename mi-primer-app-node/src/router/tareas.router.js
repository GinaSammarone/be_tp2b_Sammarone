const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareas.controller');
const autenticar = require('../middlewares/autenticar.middleware');

// Rutas Públicas
router.get('/', tareasController.getTodasLasTareas);
router.get('/:id', tareasController.obtenerTareaPorId);

// Rutas Privadas (Protegidas por el middleware)
router.post('/', autenticar, tareasController.crearTarea);
router.put('/:id', autenticar, tareasController.actualizarTarea);
router.delete('/:id', autenticar, tareasController.eliminarTarea);

module.exports = router;