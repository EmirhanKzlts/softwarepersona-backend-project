
const { write } = require("node:fs");
const { readJsonFile, writeJsonFile } = require("../utils/fileHandler");

const findAll = () => {
    return readJsonFile("tasks.json");
};

const findById = async (id) => {
    const tasks = await findAll();
    return tasks.find(task => task.id === id);
};

const create = async (task) => {
    const allTasks = await findAll();

    const newId = allTasks.length === 0 ? 1 : Math.max(...allTasks.map(task => task.id)) + 1;

    const newTask = {
        ...task,
        id: newId
    };

    allTasks.push(newTask);
    await writeJsonFile("tasks.json", allTasks);
    return newTask;
};

const update = async (id, taskData) => {
    const allTasks = await findAll();

    const index = allTasks.findIndex(task => task.id === id);

    if (index === -1) {
        return undefined;
    }

    const updatedTask = {
        ...allTasks[index],
        ...taskData,
        id: allTasks[index].id
    };

    allTasks[index] = updatedTask;
    await writeJsonFile("tasks.json", allTasks);
    return updatedTask;
};

const deleteById = async (id) => {
    const allTasks = await findAll();

    const index = allTasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }

    allTasks.splice(index, 1);
    await writeJsonFile("tasks.json", allTasks);
    return true;
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    deleteById
};