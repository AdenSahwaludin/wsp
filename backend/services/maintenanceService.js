const db = require('../config/database');

const addMaintenance = async (vehicleId, date, description, cost, odometer) => {
    const [result] = await db.execute(
        'INSERT INTO maintenances (vehicle_id, date, description, cost, odometer) VALUES (?, ?, ?, ?, ?)',
        [vehicleId, date, description, cost, odometer]
    );
    return result.insertId;
};

const getMaintenanceByVehicleId = async (vehicleId) => {
    const [rows] = await db.execute('SELECT * FROM maintenances WHERE vehicle_id = ? ORDER BY date DESC', [vehicleId]);
    return rows;
};

const getMaintenanceById = async (id) => {
    const [rows] = await db.execute('SELECT * FROM maintenances WHERE id = ?', [id]);
    return rows[0];
};

const updateMaintenance = async (id, date, description, cost, odometer) => {
    await db.execute(
        'UPDATE maintenances SET date = ?, description = ?, cost = ?, odometer = ? WHERE id = ?',
        [date, description, cost, odometer, id]
    );
};

const deleteMaintenance = async (id) => {
    await db.execute('DELETE FROM maintenances WHERE id = ?', [id]);
};

module.exports = {
    addMaintenance,
    getMaintenanceByVehicleId,
    getMaintenanceById,
    updateMaintenance,
    deleteMaintenance
};
