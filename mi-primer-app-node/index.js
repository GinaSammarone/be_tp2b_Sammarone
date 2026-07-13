const express = require('express'); // Importa la librería Express
const app = express(); 
const PORT = 3000; // Puerto en el que se ejecutará el servidor

    app.use(express.json());
    const tareasRouter = require('./src/router/tareas.router');
    app.use('/api/tareas', tareasRouter);

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });

   // app.use((err, req, res, next) => {
   //     console.error(err.stack);
    //    res.status(err.status || 500).json({ 
    //        mensaje: err.message || 'Ocurrió un error inesperado en el servidor', });
   // });