"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const taskManager_js_1 = require("./taskManager.js");
// Part 1: Reading Command Line Arguments
console.log(process.argv);
// Store the command from process.argv[2]
const command = process.argv[2];
// Part 2: Build the CLI
switch (command) {
    case 'add': {
        // Get task name and priority from command line arguments
        const taskName = process.argv[3];
        const priorityStr = process.argv[4];
        if (!taskName || !priorityStr) {
            console.log('Usage: add <task-name> <priority>');
            console.log('Priority must be 1, 2, or 3');
            break;
        }
        // Convert priority from string to number
        const priority = parseInt(priorityStr, 10);
        if (priority !== 1 && priority !== 2 && priority !== 3) {
            console.log('Priority must be 1, 2, or 3');
            break;
        }
        const newTask = (0, taskManager_js_1.createTask)(taskName, priority);
        console.log(`✓ Task created: "${newTask.name}" (Priority: ${newTask.priority})`);
        break;
    }
    case 'list': {
        const tasks = (0, taskManager_js_1.listTasks)();
        if (tasks.length === 0) {
            console.log('No tasks found.');
            break;
        }
        console.log('\n📋 Task List:\n');
        tasks.forEach((task) => {
            const status = task.isComplete ? '✓' : '○';
            const priorityLabel = task.priority === 1 ? 'HIGH' : task.priority === 2 ? 'MED' : 'LOW';
            console.log(`${status} [${task.id}] ${task.name} (Priority: ${priorityLabel})`);
        });
        console.log('');
        break;
    }
    case 'complete': {
        const idStr = process.argv[3];
        if (!idStr) {
            console.log('Usage: complete <task-id>');
            break;
        }
        const id = parseInt(idStr, 10);
        try {
            const updatedTask = (0, taskManager_js_1.toggleComplete)(id);
            const status = updatedTask.isComplete ? 'completed' : 'incomplete';
            console.log(`✓ Task "${updatedTask.name}" marked as ${status}`);
        }
        catch (error) {
            console.log(`Error: ${error.message}`);
        }
        break;
    }
    case 'delete': {
        const idStr = process.argv[3];
        if (!idStr) {
            console.log('Usage: delete <task-id>');
            break;
        }
        const id = parseInt(idStr, 10);
        const success = (0, taskManager_js_1.deleteTask)(id);
        if (success) {
            console.log(`✓ Task ${id} deleted`);
        }
        else {
            console.log(`Error: Task with id ${id} not found`);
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
//# sourceMappingURL=index.js.map