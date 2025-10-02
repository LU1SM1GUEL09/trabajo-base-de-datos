const mongoose = require('mongoose');

const herramientaSchema = new mongoose.Schema({
    nombre: String,
    categoria: String,
    precio: Number,
    stock: Number
}, {
    collection: 'herramientas'  // importante para enlazar a tu colección existente
});

module.exports = mongoose.model('Herramienta', herramientaSchema);
