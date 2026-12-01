
const { readJsonFile } = require("../utils/fileHandler");

const findAll = () => {
    return readJsonFile("employees.json");
};

const findByIds = async (ids) => {
    const allEmployees = await findAll();
    return allEmployees.filter(employee => ids.includes(employee.id));
};

module.exports = {
    findAll,
    findByIds
};