import { readFileSync, writeFileSync } from 'node:fs';
import type { Task } from './types.js';

const FILE_PATH = './tasks.json';

const saveTasks = (tasks: Task[]): void => {
  writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};

const loadTasks = (): Task[] => {
  try {
    const data = readFileSync(FILE_PATH, 'utf-8');
    return JSON.parse(data) as Task[];
  } catch (error) {
    return [];
  }
};

const createTask = (name: string, priority: 1 | 2 | 3): Task => {
  const newTask: Task = {
    id: Date.now(),
    name,
    priority,
    isComplete: false,
    createdAt: new Date(),
    status: 'pending',
  };

  const tasks = loadTasks();
  tasks.push(newTask);
  saveTasks(tasks);

  return newTask;
};

const listTasks = (): Task[] => {
  return loadTasks();
};

const filterByPriority = (priority: 1 | 2 | 3): Task[] => {
  const tasks = loadTasks();
  return tasks.filter((task) => task.priority === priority);
};

// --- Test it ---
createTask(`Task ${Math.floor(Math.random() * 1000)}`, 1);
createTask(`Task ${Math.floor(Math.random() * 1000)}`, 2);
createTask(`Task ${Math.floor(Math.random() * 1000)}`, 3);

console.log('All tasks:', listTasks());
console.log('Priority 1:', filterByPriority(1));
