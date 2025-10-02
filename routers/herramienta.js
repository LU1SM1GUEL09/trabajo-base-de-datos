const express = require('express');
const router = express.Router();
const herramientasController = require('../controllers/herramienta');

// Rutas CRUD
router.get('/', herramientasController.getHerramientas);
router.post('/', herramientasController.createHerramienta);

// Manejar PUT sin ID para devolver un mensaje claro
router.put('/', (req, res) => {
  return res.status(400).json({ message: 'Falta el ID en la URL. Use PUT /api/herramientas/:id' });
});

router.get('/:id', herramientasController.getHerramientaById);
router.put('/:id', herramientasController.updateHerramienta);
router.delete('/:id', herramientasController.deleteHerramienta);

module.exports = router;
