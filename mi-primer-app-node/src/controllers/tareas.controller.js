 const tareasService = require('../services/tareas.service');

 const getTodasLasTareas = (req, res) => {
    const todasLasTareas = tareasService.obtenerTodasLasTareas();
    res.json(todasLasTareas);
    };
    
    const obtenerTareaPorId = (req, res) => {
        const buscarId = parseInt(req.params.id);
        const tarea = tareasService.obtenerTareaPorId(buscarId);
    if (tarea) {
        res.status(200).json(tarea);
      } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
      }
    };
    
    const crearTarea = (req, res) => {
      const { descripcion } = req.body;
      if(!descripcion) {
        return res.status(400).json({ error: 'La descripción es requerida' });
      }
     const nuevaTarea = tareasService.crearTarea(descripcion);
      res.status(201).json(nuevaTarea);
    };

    const actualizarTarea = (req, res) => {
    const buscarId = parseInt(req.params.id);
    const { descripcion, completada } = req.body;
    
    // Delegamos la actualización completa al servicio
    const tareaActualizada = tareasService.actualizarTarea(buscarId, descripcion, completada);
    
    if (tareaActualizada) {
        res.status(200).json(tareaActualizada);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
};

   const eliminarTarea = (req, res) => {
    const buscarId = parseInt(req.params.id);
    
    // Delegamos el borrado al servicio
    const exito = tareasService.eliminarTarea(buscarId);
    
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