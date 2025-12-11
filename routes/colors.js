const express = require('express');
const router = express.Router();
const colorsController = require('../controllers/colorsController');

router.get('/', colorsController.getAllColors);
router.get('/:id', colorsController.getColorById);
router.post('/', colorsController.createColor);
router.put('/:id', colorsController.updateColor);
router.delete('/:id', colorsController.deleteColor);
router.get('/random/hex', colorsController.getRandomHex);
router.get('/random/rgb', colorsController.getRandomRgb);

module.exports = router;