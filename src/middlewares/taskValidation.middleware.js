
const Status = require("../constants/taskStatus");
const Priority = require("../constants/taskPriority");

const validateTaskId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Task ID must be a positive integer."
        });
    }

    next();
};

const validateCreateTask = (req, res, next) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Request body must be an object."
        });
    }

    const {
        title,
        description,
        projectId,
        employeeIds,
        priority
    } = req.body;

    const allowedFields = [
        "title",
        "description",
        "projectId",
        "employeeIds",
        "priority"
    ];

    const invalidFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            message: `Invalid fields: ${invalidFields.join(", ")}.`
        });
    }

    if (typeof title !== "string" || title.trim().length === 0) {
        return res.status(400).json({
            message: "Title must be a non-empty string."
        });
    }

    if (typeof description !== "string" || description.trim().length === 0 || description.trim().length >= 255) {
        return res.status(400).json({
            message: "Description must be a non-empty string."
        });
    }

    if (!Number.isSafeInteger(projectId) || projectId <= 0) {
        return res.status(400).json({
            message: "Project ID must be a positive integer."
        });
    }

    if (employeeIds !== undefined) {
        if (!Array.isArray(employeeIds)) {
            return res.status(400).json({
                message: "Employee IDs must be an array."
            });
        }

        if (!employeeIds.every(id => Number.isSafeInteger(id) && id > 0)){
        return res.status(400).json({
            message: "Employee IDs must be positive integers."
        });
    }

    if (new Set(employeeIds).size !== employeeIds.length) {
        return res.status(400).json({
            message: "Employee IDs must be not contain duplicates."
        });
    }
    }

    if (priority !== undefined && !Object.values(Priority).includes(priority)) {
        return res.status(400).json({
            message: "Priority must be LOW, MEDIUM or HIGH."
        });
    }
    
    next();
};

const validateUpdateTask = (req, res, next) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Request body must be an object."
        });
    }

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "At least one field must be provided."
        });
    }

    const allowedFields = [
        "title",
        "description",
        "projectId",
        "status",
        "priority",
        "addEmployeeIds",
        "removeEmployeeIds"
    ];

    const invalidFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            message: `Invalid fields: ${invalidFields.join(", ")}.`
        });
    }

    const {
        title,
        description,
        projectId,
        status,
        priority,
        addEmployeeIds,
        removeEmployeeIds
    } = req.body;

    if (title !== undefined) {
        if (typeof title !== "string" || title.trim().length === 0) {
            return res.status(400).json({
                message: "Title must be a non-empty string."
            });
        }
    }

    if (description !== undefined) {
        if (typeof description !== "string" || description.trim().length === 0 || description.trim().length >= 255) {
            return res.status(400).json({
                message: "Description must be a non-empty string."
            });
        }
    }

    if (projectId !== undefined) {
        if (!Number.isSafeInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                message: "Project ID must be a positive integer."
            });
        }
    }

    if (status !== undefined && !Object.values(Status).includes(status)) {
        return res.status(400).json({
            message: "Status must be PENDING, IN_PROGRESS or COMPLETED."
        });
    }

    if (priority !== undefined && !Object.values(Priority).includes(priority)) {
        return res.status(400).json({
            message: "Priority must be LOW, MEDIUM or HIGH."
        });
    }

    if (addEmployeeIds !== undefined) {
        if (!Array.isArray(addEmployeeIds)) {
            return res.status(400).json({
                message: "Add employee IDs must be an array."
            });
        }

        if (!addEmployeeIds.every(id => Number.isSafeInteger(id) && id > 0)) {
            return res.status(400).json({
                message: "Add employee IDs must be positive integers."
            });
        }

        if (new Set(addEmployeeIds).size !== addEmployeeIds.length) {
            return res.status(400).json({
                message: "Add employee IDs must not contain duplicates."
            });
        }
    }

    if (removeEmployeeIds !== undefined) {
        if (!Array.isArray(removeEmployeeIds)) {
            return res.status(400).json({
                message: "Remove employee IDs must be an array."
            });
        }

        if (!removeEmployeeIds.every(id => Number.isSafeInteger(id) && id > 0)) {
            return res.status(400).json({
                message: "Remove employee IDs must be positive integers."
            });
        }

        if (new Set(removeEmployeeIds).size !== removeEmployeeIds.length) {
            return res.status(400).json({
                message: "Remove employee IDs must not contain duplicates."
            });
        }
    }

    if (addEmployeeIds !== undefined && removeEmployeeIds !== undefined) {
        const hasConflict = addEmployeeIds.some(
            id => removeEmployeeIds.includes(id)
        );

        if (hasConflict) {
            return res.status(400).json({
                message: "An employee cannot be added and removed in the same request."
            })
        }
    }
    
    next();
};



module.exports = {
    validateTaskId,
    validateCreateTask,
    validateUpdateTask
};