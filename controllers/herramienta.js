
const Herramienta = require('../models/herramienta');

// Obtener todas las herramientas
exports.getHerramientas = async (req, res) => {
  try {
    const herramientas = await Herramienta.find();
    res.json(herramientas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear una nueva herramienta
exports.createHerramienta = async (req, res) => {
  try {
    const nuevaHerramienta = new Herramienta(req.body);
    await nuevaHerramienta.save();
    res.status(201).json(nuevaHerramienta);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Obtener una herramienta por ID
exports.getHerramientaById = async (req, res) => {
  try {
    const herramienta = await Herramienta.findById(req.params.id);
    if (!herramienta) return res.status(404).json({ message: 'Herramienta no encontrada' });
    res.json(herramienta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar una herramienta
exports.updateHerramienta = async (req, res) => {
  try {
    const herramienta = await Herramienta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!herramienta) return res.status(404).json({ message: 'Herramienta no encontrada' });
    res.json(herramienta);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Eliminar una herramienta
exports.deleteHerramienta = async (req, res) => {
  try {
    const herramienta = await Herramienta.findByIdAndDelete(req.params.id);
    if (!herramienta) return res.status(404).json({ message: 'Herramienta no encontrada' });
    res.json({ message: 'Herramienta eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
