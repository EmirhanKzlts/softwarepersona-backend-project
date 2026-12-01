
require("dotenv").config();

const app = require("./app");
const PORT = process.env.PORT;

const startServer = async () => {
    const server = app.listen(PORT, () => {
        console.log(`Server ${PORT} portu üzerinde çalışıyor.`)
    });

    server.on("error", (error) => {
        console.error("Server başlatılamadı:", error.message);
        process.exit(1);
    });
};

startServer();