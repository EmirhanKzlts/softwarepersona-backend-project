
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
        throw new Error("Task not found.");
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
        throw new Error("Project not found.");
    }

    const employees = await employeeRepository.findByIds(employeeIds);

    if (employees.length !== employeeIds.length) {
        throw new Error("One or more employees not found.");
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
        throw new Error("Task not found.");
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
            throw new Error("Project not found.");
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
            throw new Error("One or more employees not found.");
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
        throw new Error("Task not found.");
    }

    return toTaskResponse(updatedTask);
};

const deleteTask = async (id) => {
    const deleted = await taskRepository.deleteById(id);

    if (!deleted) {
        throw new Error("Task not found.");
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
