const express = require('express');
const router = express.Router();
const { getMachines, updateMachine } = require('../controllers/productionController');

router.get('/', getMachines);
router.put('/:id', updateMachine);

module.exports = router;
