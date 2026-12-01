
const taskRepository = require("../repositories/task.repository");
const employeeRepository = require("../repositories/employee.repository");
const projectRepository = require("../repositories/project.repository");

const Status = require("../constants/taskStatus");
const Priority = require("../constants/taskPriority");

const toTaskResponse = async (task) => {
    const project = await projectRepository.findById(task.projectId);
    const employees = await employeeRepository.findByIds(task.employeeIds);

    return {
        id: task.id,
        title: task.title,
        description: title.description,
        project,
        employees,
        status: task.status,
        priority: task.priority,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt
    };
};

const getAllTasks = async () => {
    const tasks = await taskRepository.findAll();

    const taskResponses = await Promise.all(
        tasks.map(task => toTaskResponse(task))
    );

    return taskResponses;
};

const getTaskById = async (id) => {
    const task = await taskRepository.findById(id);

    if (!task) {
        const error = new Error("Task not found.");
        error.statusCode = 404;
        throw error;
    }

    return toTaskResponse(task);
};

const createTask = async (taskData) => {
    const {
        title,
        description,
        projectId,
        employeeIds = [],
        priority = Priority.MEDIUM,
    } = taskData;

    const project = await projectRepository.findById(projectId);

    if (!project) {
        const error = new Error("Project not found.");
        error.statusCode = 404;
        throw error;
    }

    const employees = await employeeRepository.findByIds(employeeIds);

    if (employees.length !== employeeIds.length) {
        const error = new Error("One or more employees not found.");
        error.statusCode = 404;
        throw error;
    }

    const now = new Date().toISOString();

    const task = {
        title,
        description,
        projectId,
        employeeIds,
        status: Status.PENDING,
        priority,
        createdAt: now,
        updatedAt: now
    };

    const createdTask = await taskRepository.create(task);
    return toTaskResponse(createdTask);
};

const updateTask = async (id, taskData) => {
    const task = await taskRepository.findById(id);

    if (!task) {
        const error = new Error("Task not found.");
        error.statusCode = 404;
        throw error;
    }

    const {
        title,
        description,
        projectId,
        status,
        priority,
        addEmployeeIds = [],
        removeEmployeeIds = []
    } = taskData;

    const updates = {};

    if (title !== undefined) {
        updates.title = title;
    }

    if (description !== undefined) {
        updates.description = description
    }

    if (status !== undefined) {
        updates.status = status
    }

    if (priority !== undefined) {
        updates.priority = priority
    }

    if (projectId !== undefined) {
        const project = await projectRepository.findById(projectId);

        if (!project) {
            const error = new Error("Project not found.");
            error.statusCode = 404;
            throw error;
        }

        updates.projectId = projectId;
    }

    const employeeIdsToCheck = [
        ...addEmployeeIds,
        ...removeEmployeeIds
    ]

    if (employeeIdsToCheck.length > 0) {
        const employees = await employeeRepository.findByIds(employeeIdsToCheck);

        if (employees.length !== employeeIdsToCheck.length) {
            const error = new Error("One or more employees not found.");
            error.statusCode = 404;
            throw error;
        }

        const employeeIds = new Set(task.employeeIds);

        for (const employeeId of addEmployeeIds) {
            employeeIds.add(employeeId);
        }

        for (const employeeId of removeEmployeeIds) {
            employeeIds.delete(employeeId);
        }

        updates.employeeIds = [...employeeIds];
    }

    updates.updatedAt = new Date().toISOString();

    const updatedTask = await taskRepository.update(id, updates);
    if (!updatedTask) {
        const error = new Error("Task not found.");
        error.statusCode = 404;
        throw error;
    }

    return toTaskResponse(updatedTask);
};

const deleteTask = async (id) => {
    const deleted = await taskRepository.deleteById(id);

    if (!deleted) {
        const error = new Error("Task not found.");
        error.statusCode = 404;
        throw error;
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
