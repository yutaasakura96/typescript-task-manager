"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTask = exports.toggleComplete = exports.saveTasks = exports.loadTasks = exports.listTasks = exports.getTasksByStatus = exports.findTaskOrThrow = exports.filterByPriority = exports.deleteTask = exports.createTask = void 0;
var node_fs_1 = require("node:fs");
var narrowing_1 = require("./narrowing");
var FILE_PATH = './tasks.json';
var saveTasks = function (tasks) {
    (0, node_fs_1.writeFileSync)(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};
exports.saveTasks = saveTasks;
var loadTasks = function () {
    try {
        var data = (0, node_fs_1.readFileSync)(FILE_PATH, 'utf-8');
        var parsed = JSON.parse(data);
        if (!Array.isArray(parsed)) {
            return [];
        }
        // Validate each task using type guard - much safer than casting with 'as'
        return parsed.filter(narrowing_1.isTask);
    }
    catch (_a) {
        return [];
    }
};
exports.loadTasks = loadTasks;
var findTaskOrThrow = function (tasks, id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (!task) {
        throw new Error("Task with id ".concat(id, " not found"));
    }
    return task;
};
exports.findTaskOrThrow = findTaskOrThrow;
var createTask = function (taskInput) {
    var tasks = loadTasks();
    var newTask = __assign(__assign({ id: Date.now() }, taskInput), { isComplete: false, createdAt: new Date(), status: 'pending' });
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
};
exports.createTask = createTask;
var updateTask = function (id, updates) {
    var tasks = loadTasks();
    var task = findTaskOrThrow(tasks, id);
    Object.assign(task, updates);
    saveTasks(tasks);
    return task;
};
exports.updateTask = updateTask;
var deleteTask = function (id) {
    var tasks = loadTasks();
    var updatedTasks = tasks.filter(function (t) { return t.id !== id; });
    if (updatedTasks.length === tasks.length) {
        return false;
    }
    saveTasks(updatedTasks);
    return true;
};
exports.deleteTask = deleteTask;
var toggleComplete = function (id) {
    var tasks = loadTasks();
    var task = findTaskOrThrow(tasks, id);
    task.isComplete = !task.isComplete;
    task.status = task.isComplete ? 'completed' : 'pending';
    saveTasks(tasks);
    return task;
};
exports.toggleComplete = toggleComplete;
var listTasks = function () {
    return loadTasks();
};
exports.listTasks = listTasks;
var getTasksByStatus = function (status) {
    return loadTasks().filter(function (task) { return task.status === status; });
};
exports.getTasksByStatus = getTasksByStatus;
var filterByPriority = function (priority) {
    return loadTasks().filter(function (task) { return task.priority === priority; });
};
exports.filterByPriority = filterByPriority;
var groupByPriority = function (tasks) {
    return tasks.reduce(function (acc, task) {
        acc[task.priority].push(task);
        return acc;
    }, { 1: [], 2: [], 3: [] });
};
