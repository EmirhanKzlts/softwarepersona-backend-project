
const { readJsonFile } = require("../utils/fileHandler");

const findAll = () => {
    return readJsonFile("projects.json");
};

const findById = async (id) => {
    const allProjects = await findAll();
    return allProjects.find(project => project.id === id);
};

module.exports = {
    findAll,
    findById
};