"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var taskManager_1 = require("./taskManager");
var command = process.argv[2];
var isValidPriority = function (value) {
    return value === 1 || value === 2 || value === 3;
};
switch (command) {
    case 'add': {
        var taskName = process.argv[3];
        var priorityStr = process.argv[4];
        if (!taskName || !priorityStr) {
            console.log('Usage: add <task-name> <priority>');
            console.log('Priority must be 1, 2, or 3');
            break;
        }
        var priority = parseInt(priorityStr, 10);
        if (!isValidPriority(priority)) {
            console.log('Priority must be 1, 2, or 3');
            break;
        }
        var newTask = (0, taskManager_1.createTask)({
            name: taskName,
            priority: priority,
            isComplete: false,
            createdAt: new Date(),
            status: 'pending',
        });
        console.log("\u2713 Task created: \"".concat(newTask.name, "\" (Priority: ").concat(newTask.priority, ")"));
        break;
    }
    case 'list': {
        var tasks = (0, taskManager_1.listTasks)();
        if (tasks.length === 0) {
            console.log('No tasks found.');
            break;
        }
        console.log('\n📋 Task List:\n');
        tasks.forEach(function (task) {
            var status = task.isComplete ? '✓' : '○';
            var priorityLabel = task.priority === 1 ? 'HIGH' : task.priority === 2 ? 'MED' : 'LOW';
            console.log("".concat(status, " [").concat(task.id, "] ").concat(task.name, " (Priority: ").concat(priorityLabel, ")"));
        });
        console.log('');
        break;
    }
    case 'complete': {
        var idStr = process.argv[3];
        if (!idStr) {
            console.log('Usage: complete <task-id>');
            break;
        }
        var id = parseInt(idStr, 10);
        try {
            var updatedTask = (0, taskManager_1.toggleComplete)(id);
            var status_1 = updatedTask.isComplete ? 'completed' : 'incomplete';
            console.log("\u2713 Task \"".concat(updatedTask.name, "\" marked as ").concat(status_1));
        }
        catch (error) {
            console.log("Error: ".concat(error.message));
        }
        break;
    }
    case 'delete': {
        var idStr = process.argv[3];
        if (!idStr) {
            console.log('Usage: delete <task-id>');
            break;
        }
        var id = parseInt(idStr, 10);
        var success = (0, taskManager_1.deleteTask)(id);
        if (success) {
            console.log("\u2713 Task ".concat(id, " deleted"));
        }
        else {
            console.log("Error: Task with id ".concat(id, " not found"));
        }
        break;
    }
    default:
        console.log('Unknown command');
        console.log('\nAvailable commands:');
        console.log('  add <task-name> <priority>  - Add a new task (priority: 1=high, 2=med, 3=low)');
        console.log('  list                        - List all tasks');
        console.log('  complete <task-id>          - Toggle task completion status');
        console.log('  delete <task-id>            - Delete a task');
        break;
}
