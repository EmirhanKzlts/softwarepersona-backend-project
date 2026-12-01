
const express = require("express");
const taskController = require("../controllers/task.controller");

const {
    validateTaskId,
    validateCreateTask,
    validateUpdateTask
} = require("../middlewares/taskValidation.middleware");

const router = express.Router();

router.post("/", validateCreateTask, taskController.createTask);
router.get("/", taskController.getAllTasks);
router.get("/:id", validateTaskId, taskController.getTaskById);
router.patch("/:id", validateTaskId, validateUpdateTask, taskController.updateTask);
router.delete("/:id", validateTaskId, taskController.deleteTask);

module.exports = router;