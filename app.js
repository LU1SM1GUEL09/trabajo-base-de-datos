// index.js
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000; // Puerto en el que se levantará el servidor

// Middleware para poder trabajar con JSON
app.use(express.json());

// Montar rutas (ajustado a herramientas)
const herramientasRouter = require('./routers/herramienta');
app.use('/api/herramientas', herramientasRouter);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor de Herramientas funcionando 🚀');
});

// Manejar rutas no encontradas con JSON
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint no encontrado', path: req.originalUrl });
});

// Conexión a MongoDB (base ferreteria)
mongoose.connect('mongodb://127.0.0.1:27017/ferreteria')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error conectando a MongoDB:', err));

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
