import chalk from 'chalk';
import {
  createTask,
  deleteTask,
  getErrorMessage,
  listTasks,
  toggleComplete,
  updateTask,
} from './async-tasks';

const command = process.argv[2];

const isValidPriority = (value: unknown): value is 1 | 2 | 3 => {
  return value === 1 || value === 2 || value === 3;
};

const main = async (): Promise<void> => {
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

      try {
        const newTask = await createTask({
          name: taskName,
          priority: priority,
        });
        const priorityColor =
          priority === 1 ? chalk.green : priority === 2 ? chalk.yellow : chalk.red;
        console.log(
          `✓ Task created: ${chalk.bold(newTask.name)} (Priority: ${priorityColor(newTask.priority)})`,
        );
      } catch (error) {
        console.log(`Error: ${getErrorMessage(error)}`);
      }
      break;
    }

    case 'list': {
      const tasks = await listTasks();

      if (tasks.length === 0) {
        console.log('No tasks found.');
        break;
      }

      console.log('\n📋 Task List:\n');
      tasks.forEach((task) => {
        const status = task.isComplete ? '✓' : '○';
        const priorityLabel = task.priority === 1 ? 'HIGH' : task.priority === 2 ? 'MED' : 'LOW';
        const priorityColor =
          task.priority === 1 ? chalk.green : task.priority === 2 ? chalk.yellow : chalk.red;
        const taskName = chalk.bold(task.name);

        const output = `${status} [${task.id}] ${taskName} (Priority: ${priorityColor(priorityLabel)})`;
        console.log(task.isComplete ? chalk.dim(output) : output);
      });
      console.log('');
      break;
    }

    case 'complete': {
      const id = process.argv[3];

      if (!id) {
        console.log('Usage: complete <task-id>');
        break;
      }

      try {
        const updatedTask = await toggleComplete(id);
        const status = updatedTask.isComplete ? 'completed' : 'incomplete';
        console.log(`✓ Task ${chalk.bold(updatedTask.name)} marked as ${status}`);
      } catch (error) {
        console.log(`Error: ${getErrorMessage(error)}`);
      }
      break;
    }

    case 'delete': {
      const id = process.argv[3];

      if (!id) {
        console.log('Usage: delete <task-id>');
        break;
      }

      const result = await deleteTask(id);

      if (result.status === 'success') {
        console.log(`✓ Task ${chalk.bold(result.data.name)} (${id}) deleted`);
      } else {
        console.log(`Error: ${result.message}`);
      }
      break;
    }

    case 'update': {
      const id = process.argv[3];
      const newName = process.argv[4];

      if (!id || !newName) {
        console.log('Usage: update <task-id> <new-name>');
        break;
      }

      const result = await updateTask(id, { name: newName });
      if (result.status === 'success') {
        console.log(`✓ Task updated: ${chalk.bold(result.data.name)}`);
      } else {
        console.log(`Error: ${result.message}`);
      }
      break;
    }

    default:
      console.log('Unknown command');
      console.log('\nAvailable commands:');
      console.log(
        '  add <task-name> <priority>  - Add a new task (priority: 1=high, 2=med, 3=low)',
      );
      console.log('  list                        - List all tasks');
      console.log('  complete <task-id>          - Toggle task completion status');
      console.log('  update <task-id> <new-name> - Update a task name');
      console.log('  delete <task-id>            - Delete a task');
      break;
  }
};

main().catch((error) => {
  console.error(`Fatal error: ${getErrorMessage(error)}`);
  process.exit(1);
});
