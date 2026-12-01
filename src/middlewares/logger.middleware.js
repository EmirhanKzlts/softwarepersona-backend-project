
const fs = require("fs/promises");
const path = require("path");

const logDirectory = path.join(__dirname, "../../logs");
const logFilePath = path.join(logDirectory, "requests.log");

const logger = async (req, res, next) => {
    const method = req.method;
    const endpoint = req.originalUrl;
    const timestamp = new Date().toISOString();

    const logMessage = `[${timestamp}] ${method}, ${endpoint}`;

    console.log(logMessage);

    try {
        await fs.mkdir(logDirectory, { recursive: true });
        await fs.appendFile(logFilePath, logMessage + "\n", 'utf-8');
    } catch (error) {
        console.error("Log kaydedilemedi:", error.message);
    }

    next();
};

module.exports = logger;