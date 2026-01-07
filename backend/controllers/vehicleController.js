const vehicleService = require('../services/vehicleService');

const createVehicle = async (req, res) => {
    try {
        const { type, brand, model, year, plate_number } = req.body;
        const userId = req.user.id;

        if (!type || !brand || !model || !year || !plate_number) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const vehicleId = await vehicleService.createVehicle(userId, type, brand, model, year, plate_number);
        res.status(201).json({ message: 'Vehicle added successfully', vehicleId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getVehicles = async (req, res) => {
    try {
        const userId = req.user.id;
        const vehicles = await vehicleService.getVehiclesByUserId(userId);
        res.json(vehicles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getVehicleById = async (req, res) => {
    try {
        const { id } = req.params;
        const vehicle = await vehicleService.getVehicleById(id);

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        // Check ownership
        if (vehicle.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(vehicle);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const updateVehicle = async (req, res) => {
    try {
        const { id } = req.params;
        const { type, brand, model, year, plate_number } = req.body;

        const vehicle = await vehicleService.getVehicleById(id);
        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        if (vehicle.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await vehicleService.updateVehicle(id, type, brand, model, year, plate_number);
        res.json({ message: 'Vehicle updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteVehicle = async (req, res) => {
    try {
        const { id } = req.params;
        const vehicle = await vehicleService.getVehicleById(id);

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        if (vehicle.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await vehicleService.deleteVehicle(id);
        res.json({ message: 'Vehicle deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    createVehicle,
    getVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle
};
