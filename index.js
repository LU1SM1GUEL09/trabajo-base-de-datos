
// Este archivo solo conecta a MongoDB. El archivo principal del servidor es app.js

const mongoose = require('mongoose');

// URL de conexión (si es local usa localhost, si es Atlas usa el string de conexión que te da MongoDB Atlas)
mongoose.connect('mongodb://127.0.0.1:27017/ferreteria')
    .then(() => console.log('✅ Conectado a la base de datos ferreteria'))
    .catch(err => console.error('❌ Error al conectar:', err));
