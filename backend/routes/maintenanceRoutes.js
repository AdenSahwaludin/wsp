const express = require('express');
const router = express.Router();
const maintenanceController = require('../controllers/maintenanceController');
const authenticateToken = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.post('/', maintenanceController.addMaintenance);
router.get('/vehicle/:vehicleId', maintenanceController.getMaintenanceByVehicle);
router.get('/:id', maintenanceController.getMaintenanceById);
router.put('/:id', maintenanceController.updateMaintenance);
router.delete('/:id', maintenanceController.deleteMaintenance);

module.exports = router;
