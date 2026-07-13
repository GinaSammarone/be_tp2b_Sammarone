const express = require('express');
const app = express();
const PORT = 3000;

// 1. Clave absoluta para evitar errores de req.body undefined
app.use(express.json());

// 2. Montamos el router bajo el prefijo solicitado
const tareasRouter = require('./src/router/tareas.router');
app.use('/tareas', tareasRouter);

// 3. Encendemos el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});