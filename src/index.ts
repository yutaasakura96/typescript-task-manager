import { createTask, deleteTask, listTasks, toggleComplete } from './taskManager';

const command = process.argv[2];

const isValidPriority = (value: unknown): value is 1 | 2 | 3 => {
  return value === 1 || value === 2 || value === 3;
};

switch (command) {
  case 'add': {
    const taskName = process.argv[3];
    const priorityStr = process.argv[4];

    if (!taskName || !priorityStr) {
      console.log('Usage: add <task-name> <priority>');
      console.log('Priority must be 1, 2, or 3');
      break;
    }

    const priority = parseInt(priorityStr, 10);

    if (!isValidPriority(priority)) {
      console.log('Priority must be 1, 2, or 3');
      break;
    }

    const newTask = createTask({
      name: taskName,
      priority: priority,
      isComplete: false,
      createdAt: new Date(),
      status: 'pending',
    });
    console.log(`✓ Task created: "${newTask.name}" (Priority: ${newTask.priority})`);
    break;
  }

  case 'list': {
    const tasks = listTasks();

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
      const updatedTask = toggleComplete(id);
      const status = updatedTask.isComplete ? 'completed' : 'incomplete';
      console.log(`✓ Task "${updatedTask.name}" marked as ${status}`);
    } catch (error) {
      console.log(`Error: ${(error as Error).message}`);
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

    const success = deleteTask(id);
    if (success) {
      console.log(`✓ Task ${id} deleted`);
    } else {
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
