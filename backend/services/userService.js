const db = require('../config/database');
const bcrypt = require('bcrypt');

const createUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword]
    );
    return result.insertId;
};

const findUserByEmail = async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};

const findUserById = async (id) => {
    const [rows] = await db.execute('SELECT id, name, email, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};
