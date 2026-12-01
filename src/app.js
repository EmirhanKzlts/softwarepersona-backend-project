
const express = require("express");
const logger = require("./middlewares/logger.middleware");
const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(logger);
app.use(express.json());

app.use("/api/tasks", taskRoutes);

module.exports = app;