"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTask = exports.toggleComplete = exports.saveTasks = exports.loadTasks = exports.listTasks = exports.getTasksByStatus = exports.findTaskOrThrow = exports.filterByPriority = exports.deleteTask = exports.createTask = void 0;
const node_fs_1 = require("node:fs");
const FILE_PATH = './tasks.json';
const saveTasks = (tasks) => {
    (0, node_fs_1.writeFileSync)(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};
exports.saveTasks = saveTasks;
const loadTasks = () => {
    try {
        const data = (0, node_fs_1.readFileSync)(FILE_PATH, 'utf-8');
        return JSON.parse(data);
    }
    catch {
        return [];
    }
};
exports.loadTasks = loadTasks;
const findTaskOrThrow = (tasks, id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) {
        throw new Error(`Task with id ${id} not found`);
    }
    return task;
};
exports.findTaskOrThrow = findTaskOrThrow;
const createTask = (name, priority) => {
    const tasks = loadTasks();
    const newTask = {
        id: Date.now(),
        name,
        priority,
        isComplete: false,
        createdAt: new Date(),
        status: 'pending',
    };
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
};
exports.createTask = createTask;
const updateTask = (id, updates) => {
    const tasks = loadTasks();
    const task = findTaskOrThrow(tasks, id);
    Object.assign(task, updates);
    saveTasks(tasks);
    return task;
};
exports.updateTask = updateTask;
const deleteTask = (id) => {
    const tasks = loadTasks();
    const updatedTasks = tasks.filter((t) => t.id !== id);
    if (updatedTasks.length === tasks.length) {
        return false;
    }
    saveTasks(updatedTasks);
    return true;
};
exports.deleteTask = deleteTask;
const toggleComplete = (id) => {
    const tasks = loadTasks();
    const task = findTaskOrThrow(tasks, id);
    task.isComplete = !task.isComplete;
    task.status = task.isComplete ? 'completed' : 'pending';
    saveTasks(tasks);
    return task;
};
exports.toggleComplete = toggleComplete;
const listTasks = () => {
    return loadTasks();
};
exports.listTasks = listTasks;
const getTasksByStatus = (status) => {
    return loadTasks().filter((task) => task.status === status);
};
exports.getTasksByStatus = getTasksByStatus;
const filterByPriority = (priority) => {
    return loadTasks().filter((task) => task.priority === priority);
};
exports.filterByPriority = filterByPriority;
//# sourceMappingURL=taskManager.js.map