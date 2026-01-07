const db = require('../config/database');

const createVehicle = async (userId, type, brand, model, year, plateNumber) => {
    const [result] = await db.execute(
        'INSERT INTO vehicles (user_id, type, brand, model, year, plate_number) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, type, brand, model, year, plateNumber]
    );
    return result.insertId;
};

const getVehiclesByUserId = async (userId) => {
    const [rows] = await db.execute('SELECT * FROM vehicles WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    return rows;
};

const getVehicleById = async (id) => {
    const [rows] = await db.execute('SELECT * FROM vehicles WHERE id = ?', [id]);
    return rows[0];
};

const updateVehicle = async (id, type, brand, model, year, plateNumber) => {
    await db.execute(
        'UPDATE vehicles SET type = ?, brand = ?, model = ?, year = ?, plate_number = ? WHERE id = ?',
        [type, brand, model, year, plateNumber, id]
    );
};

const deleteVehicle = async (id) => {
    await db.execute('DELETE FROM vehicles WHERE id = ?', [id]);
};

module.exports = {
    createVehicle,
    getVehiclesByUserId,
    getVehicleById,
    updateVehicle,
    deleteVehicle
};
