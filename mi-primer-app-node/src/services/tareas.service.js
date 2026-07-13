 let tareas = [
  { id: 1, titulo: 'Aprender Node.js' },
  { id: 2, titulo: 'Crear una API REST' },
  { id: 3, titulo: 'Implementar middleware' }
];
let nextId = 4;

const obtenerTodas = () => {
    return tareas;
};

const obtenerPorId = (id) => {
    return tareas.find(t => t.id === id);
};

const crear = (titulo) => {
    const nuevaTarea = { id: nextId++, titulo };
    tareas.push(nuevaTarea);
    return nuevaTarea;
};

const actualizar = (id, titulo) => {
    const tarea = obtenerPorId(id);
    if (!tarea) return null;
    tarea.titulo = titulo;
    return tarea;
};

const eliminar = (id) => {
    const index = tareas.findIndex(t => t.id === id);
    if (index === -1) return false;
    tareas.splice(index, 1);
    return true;
};

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};