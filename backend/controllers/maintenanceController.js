const maintenanceService = require("../services/maintenanceService");
const vehicleService = require("../services/vehicleService");

const addMaintenance = async (req, res) => {
  try {
    let { vehicle_id, date, description, cost, odometer } = req.body;

    if (!vehicle_id || !date || !cost) {
      return res
        .status(400)
        .json({ message: "Vehicle ID, date, and cost are required" });
    }

    const vehicle = await vehicleService.getVehicleById(vehicle_id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    if (vehicle.user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const maintenanceId = await maintenanceService.addMaintenance(
      vehicle_id,
      date,
      description,
      cost,
      odometer
    );
    res
      .status(201)
      .json({ message: "Maintenance record added", maintenanceId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getMaintenanceByVehicle = async (req, res) => {
  try {
    const { vehicleId } = req.params;

    const vehicle = await vehicleService.getVehicleById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    if (vehicle.user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const maintenance = await maintenanceService.getMaintenanceByVehicleId(
      vehicleId
    );
    res.json(maintenance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getMaintenanceById = async (req, res) => {
  try {
    const { id } = req.params;
    const maintenance = await maintenanceService.getMaintenanceById(id);

    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    const vehicle = await vehicleService.getVehicleById(maintenance.vehicle_id);
    if (vehicle.user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(maintenance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, description, cost, odometer } = req.body;

    const maintenance = await maintenanceService.getMaintenanceById(id);
    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    const vehicle = await vehicleService.getVehicleById(maintenance.vehicle_id);
    if (vehicle.user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    await maintenanceService.updateMaintenance(
      id,
      date,
      description,
      cost,
      odometer
    );
    res.json({ message: "Maintenance record updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const maintenance = await maintenanceService.getMaintenanceById(id);

    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    const vehicle = await vehicleService.getVehicleById(maintenance.vehicle_id);
    if (vehicle.user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    await maintenanceService.deleteMaintenance(id);
    res.json({ message: "Maintenance record deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  addMaintenance,
  getMaintenanceByVehicle,
  getMaintenanceById,
  updateMaintenance,
  deleteMaintenance,
};
