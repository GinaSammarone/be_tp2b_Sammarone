 let tareas = [
      { id: 1, descripcion: 'Aprender Express.js', completada: false },
      { id: 2, descripcion: 'Construir una API', completada: false }
    ];
    let nextId = 3;

 
     const  obtenerTodasLasTareas = () =>{
        return tareas;
      } 

      const obtenerTareaPorId = (id) => {
        return tareas.find(t => t.id === id);
      }

      const crearTarea = (descripcion) => {
        const nuevaTarea = {
          id: nextId++,
          descripcion: descripcion,
          completada: false
        };
        tareas.push(nuevaTarea);
        return nuevaTarea;
      }

        const actualizarTarea = (id, descripcion, completada) => {
        const tarea = tareas.find(t => t.id === id);
        if (!tarea) {
          return null;
        }
        if (descripcion !== undefined) {
          tarea.descripcion = descripcion;
        }
        if (completada !== undefined) {
          tarea.completada = completada;
        }
        return tarea;
        }

        const eliminarTarea = (id) => {
        const index = tareas.findIndex(t => t.id === id);
        if (index !== -1) {
          tareas.splice(index, 1);
          return true;
        }
        return false;
        }
    

    module.exports = {
        obtenerTodasLasTareas,
        obtenerTareaPorId,
        crearTarea,
        actualizarTarea,
        eliminarTarea
    };