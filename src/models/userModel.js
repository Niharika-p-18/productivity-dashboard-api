const { db } = require('../config/database');
const bcrypt = require('bcryptjs');

const createUser = (username, email, password) => {
    return new Promise(async (resolve, reject) => {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            db.run(
                `INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)`,
                [username, email, hashedPassword],
                function (err) {
                    if (err) return reject(err);
                    resolve({ id: this.lastID, username, email });
                }
            );
        } catch (error) {
            reject(error);
        }
    });
};

const findUserByEmail = (email) => {
    return new Promise((resolve, reject) => {
        db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });
};

const findUserById = (id) => {
    return new Promise((resolve, reject) => {
        db.get(`SELECT id, username, email, created_at FROM users WHERE id = ?`, [id], (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};
