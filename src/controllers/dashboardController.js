const { db } = require('../config/database');

const getStats = (req, res) => {
    const userId = req.user.id;
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay())).toISOString();

    const sql = `
        SELECT 
            COUNT(*) as total_tasks,
            SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed_tasks,
            SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending_tasks,
            SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress_tasks,
            SUM(CASE WHEN deadline < datetime('now') AND status != 'Completed' THEN 1 ELSE 0 END) as overdue_tasks,
            SUM(CASE WHEN status = 'Completed' AND updated_at >= ? THEN 1 ELSE 0 END) as completed_today,
            SUM(CASE WHEN status = 'Completed' AND updated_at >= ? THEN 1 ELSE 0 END) as completed_this_week
        FROM tasks 
        WHERE user_id = ?
    `;

    db.get(sql, [startOfDay, startOfWeek, userId], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to retrieve stats', details: err.message });
        }

        const completionRate = row.total_tasks > 0 ? (row.completed_tasks / row.total_tasks) * 100 : 0;

        res.json({
            total_tasks: row.total_tasks,
            completed_tasks: row.completed_tasks,
            pending_tasks: row.pending_tasks,
            in_progress_tasks: row.in_progress_tasks,
            overdue_tasks: row.overdue_tasks,
            completed_today: row.completed_today,
            completed_this_week: row.completed_this_week,
            completion_rate: parseFloat(completionRate.toFixed(2))
        });
    });
};

module.exports = {
    getStats
};
