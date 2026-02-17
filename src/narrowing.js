"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processDate = exports.printTaskInfo = exports.isTask = void 0;
var printTaskInfo = function (task) {
    if (typeof task === 'string') {
        console.log("Task name: ".concat(task));
    }
    else {
        console.log("Task name: ".concat(task.name));
    }
};
exports.printTaskInfo = printTaskInfo;
var processDate = function (value) {
    if (value instanceof Date) {
        return value.toISOString();
    }
    else {
        var parsedDate = new Date(value);
        return parsedDate.toISOString();
    }
};
exports.processDate = processDate;
var isTask = function (value) {
    if (typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        'name' in value &&
        'isComplete' in value &&
        typeof value.id === 'number' &&
        typeof value.name === 'string' &&
        typeof value.isComplete === 'boolean') {
        return true;
    }
    return false;
};
exports.isTask = isTask;
