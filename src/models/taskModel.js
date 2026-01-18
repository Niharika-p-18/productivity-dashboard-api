const { db } = require('../config/database');

const createTask = (task) => {
    const { user_id, title, description, priority, status, deadline, tags } = task;
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO tasks (user_id, title, description, priority, status, deadline, tags) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        db.run(sql, [user_id, title, description, priority, status, deadline, tags], function (err) {
            if (err) return reject(err);
            resolve({ id: this.lastID, ...task });
        });
    });
};

const getTasksByUserId = (userId, filters = {}) => {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM tasks WHERE user_id = ?`;
        const params = [userId];

        if (filters.status) {
            sql += ` AND status = ?`;
            params.push(filters.status);
        }
        if (filters.priority) {
            sql += ` AND priority = ?`;
            params.push(filters.priority);
        }
        // Search by title or description
        if (filters.search) {
            sql += ` AND (title LIKE ? OR description LIKE ?)`;
            params.push(`%${filters.search}%`, `%${filters.search}%`);
        }

        db.all(sql, params, (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

const getTaskById = (id, userId) => {
    return new Promise((resolve, reject) => {
        const sql = `SELECT * FROM tasks WHERE id = ? AND user_id = ?`;
        db.get(sql, [id, userId], (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });
};

const updateTask = (id, userId, updates) => {
    return new Promise((resolve, reject) => {
        // Construct dynamic query
        const fields = [];
        const values = [];

        for (const [key, value] of Object.entries(updates)) {
            if (key !== 'id' && key !== 'user_id' && key !== 'created_at') {
                fields.push(`${key} = ?`);
                values.push(value);
            }
        }
        fields.push(`updated_at = CURRENT_TIMESTAMP`);

        if (fields.length === 0) return resolve({ message: 'No updates provided' });

        values.push(id);
        values.push(userId);

        const sql = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`;

        db.run(sql, values, function (err) {
            if (err) return reject(err);
            resolve({ changes: this.changes });
        });
    });
};

const deleteTask = (id, userId) => {
    return new Promise((resolve, reject) => {
        const sql = `DELETE FROM tasks WHERE id = ? AND user_id = ?`;
        db.run(sql, [id, userId], function (err) {
            if (err) return reject(err);
            resolve({ changes: this.changes });
        });
    });
};

module.exports = {
    createTask,
    getTasksByUserId,
    getTaskById,
    updateTask,
    deleteTask
};
