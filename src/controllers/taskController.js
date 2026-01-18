const taskModel = require('../models/taskModel');

const createTask = async (req, res) => {
    try {
        const { title, description, priority, deadline, tags } = req.body;

        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }

        const newTask = {
            user_id: req.user.id,
            title,
            description,
            priority: priority || 'Medium',
            status: 'Pending',
            deadline,
            tags: tags // Store as text, client can parse comma separated or JSON string
        };

        const result = await taskModel.createTask(newTask);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create task', details: error.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const filters = {
            status: req.query.status,
            priority: req.query.priority,
            search: req.query.search
        };
        const tasks = await taskModel.getTasksByUserId(req.user.id, filters);

        // Check for overdue tasks and flag them
        const now = new Date();
        const tasksWithOverdue = tasks.map(task => {
            if (task.deadline && new Date(task.deadline) < now && task.status !== 'Completed') {
                return { ...task, is_overdue: true };
            }
            return { ...task, is_overdue: false };
        });

        res.json(tasksWithOverdue);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve tasks', details: error.message });
    }
};

const getTaskById = async (req, res) => {
    try {
        const task = await taskModel.getTaskById(req.params.id, req.user.id);
        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve task', details: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const result = await taskModel.updateTask(req.params.id, req.user.id, req.body);
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Task not found or no changes made' });
        }
        const updatedTask = await taskModel.getTaskById(req.params.id, req.user.id);
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update task', details: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const result = await taskModel.deleteTask(req.params.id, req.user.id);
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete task', details: error.message });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
