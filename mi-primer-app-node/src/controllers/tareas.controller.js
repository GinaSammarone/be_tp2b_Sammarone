 const tareasService = require('../services/tareas.service');

const getTodasLasTareas = (req, res) => {
    const lista = tareasService.obtenerTodas();
    res.json(lista);
};

const obtenerTareaPorId = (req, res) => {
    const buscarId = parseInt(req.params.id);
    const tarea = tareasService.obtenerPorId(buscarId);
    if (tarea) {
        res.status(200).json(tarea);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
};

const crearTarea = (req, res) => {
    const { titulo } = req.body;
    if (!titulo) {
        return res.status(400).json({ error: 'El título es requerido' });
    }
    const nuevaTarea = tareasService.crear(titulo);
    res.status(201).json(nuevaTarea);
};

const actualizarTarea = (req, res) => {
    const buscarId = parseInt(req.params.id);
    const { titulo } = req.body;
    if (!titulo) {
        return res.status(400).json({ error: 'El título es requerido' });
    }
    const tareaActualizada = tareasService.actualizar(buscarId, titulo);
    if (tareaActualizada) {
        res.status(200).json(tareaActualizada);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
};

const eliminarTarea = (req, res) => {
    const buscarId = parseInt(req.params.id);
    const exito = tareasService.eliminar(buscarId);
    if (exito) {
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
};

module.exports = {
    getTodasLasTareas,
    obtenerTareaPorId,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};