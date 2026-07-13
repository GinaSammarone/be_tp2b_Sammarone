const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/Tareas.controller');

router.get('/', tareasController.getTodasLasTareas);
router.get('/:id', tareasController.obtenerTareaPorId);
router.post('/', tareasController.crearTarea);
router.put('/:id', tareasController.actualizarTarea);
router.delete('/:id', tareasController.eliminarTarea);

module.exports = router;
