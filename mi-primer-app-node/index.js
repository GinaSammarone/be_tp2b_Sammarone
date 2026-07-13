const express = require('express'); // Importa la librería Express
const app = express(); 
const PORT = 3000; // Puerto en el que se ejecutará el servidor

app.use(express.json());

     let tareas = [
      { id: 1, descripcion: 'Aprender Express.js', completada: false },
      { id: 2, descripcion: 'Construir una API', completada: false }
    ];
    let nextId = 3;

    app.get('/tareas', (req, res) => {
      res.json(tareas);
    });
    
    app.get('/tareas/:id', (req, res) => {
        const buscarId = parseInt(req.params.id);
        const tarea = tareas.find(t => t.id === buscarId);   
    if (tarea) {
        res.status(200).json(tarea);
      } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
      }
    });
    
    app.post('/tareas', (req, res) => {
      const { descripcion } = req.body;
      if(!descripcion) {
        return res.status(400).json({ error: 'La descripción es requerida' });
      }

      const nuevaTarea = {
        id: nextId++,
        descripcion: descripcion,
        completada: false
      };
      tareas.push(nuevaTarea);
      res.status(201).json(nuevaTarea);
    });

    app.put('/tareas/:id', (req, res) => {
      const buscarId = parseInt(req.params.id);
      const tarea = tareas.find(t => t.id === buscarId);
      if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      const { descripcion, completada } = req.body;
        if (descripcion !== undefined) {
        tarea.descripcion = descripcion;
      }
        if (completada !== undefined) { 
            tarea.completada = completada;
        }
        res.status(200).json(tarea);
    });

    app.delete('/tareas/:id', (req, res) => {
      const buscarId = parseInt(req.params.id);
      const index = tareas.findIndex(t => t.id === buscarId);   
    if (index !== -1) {
        tareas.splice(index, 1);
        res.status(204).send();
        } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
        }
    });

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });