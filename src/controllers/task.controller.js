
const taskService = require("../services/task.service");

const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        return res.status(200).json(tasks);
    } catch (error) {
        const statusCode = er.statusCode || 500;

        return res.status(statusCode).json({
            message: statusCode === 500
                ? "Internal server error."
                : error.message
        });
    }
};

const getTaskById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const task = await taskService.getTaskById(id);

        return res.status(200).json(task);
    } catch (error) {
        const statusCode = er.statusCode || 500;

        return res.status(statusCode).json({
            message: statusCode === 500
                ? "Internal server error."
                : error.message
        });
    }
};

const createTask = async (req, res) => {
    try {
        const createdTask = await taskService.createTask(req.body);
        
        return res.status(201).json(createdTask);
    } catch (error) {
        console.error(error);
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            message: statusCode === 500
                ? "Internal server error."
                : error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const updatedTask = await taskService.updateTask(id, req.body);
        
        return res.status(200).json(updatedTask);
    } catch (error) {
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            message: statusCode === 500
                ? "Internal server error."
                : error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const id = Number(req.params.id);
        await taskService.deleteTask(id);
        
        return res.status(204).send();
    } catch (error) {
        const statusCode = ero.statusCode || 500;

        return res.status(statusCode).json({
            message: statusCode === 500
                ? "Internal server error."
                : error.message
        });
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};