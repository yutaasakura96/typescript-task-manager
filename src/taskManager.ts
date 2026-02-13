import { readFileSync, writeFileSync } from 'node:fs';
import type { Task, TaskStatus } from './types';

const FILE_PATH = './tasks.json';

const saveTasks = (tasks: Task[]): void => {
  writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};

const loadTasks = (): Task[] => {
  try {
    const data = readFileSync(FILE_PATH, 'utf-8');
    return JSON.parse(data) as Task[];
  } catch {
    return [];
  }
};

const findTaskOrThrow = (tasks: Task[], id: number): Task => {
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Task with id ${id} not found`);
  }
  return task;
};

const createTask = (name: string, priority: 1 | 2 | 3): Task => {
  const tasks = loadTasks();

  const newTask: Task = {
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

const updateTask = (id: number, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Task => {
  const tasks = loadTasks();
  const task = findTaskOrThrow(tasks, id);
  Object.assign(task, updates);
  saveTasks(tasks);
  return task;
};

const deleteTask = (id: number): boolean => {
  const tasks = loadTasks();
  const updatedTasks = tasks.filter((t) => t.id !== id);

  if (updatedTasks.length === tasks.length) {
    return false;
  }

  saveTasks(updatedTasks);
  return true;
};

const toggleComplete = (id: number): Task => {
  const tasks = loadTasks();
  const task = findTaskOrThrow(tasks, id);
  task.isComplete = !task.isComplete;
  task.status = task.isComplete ? 'completed' : 'pending';
  saveTasks(tasks);
  return task;
};

const listTasks = (): Task[] => {
  return loadTasks();
};

const getTasksByStatus = (status: TaskStatus): Task[] => {
  return loadTasks().filter((task) => task.status === status);
};

const filterByPriority = (priority: 1 | 2 | 3): Task[] => {
  return loadTasks().filter((task) => task.priority === priority);
};

export {
  createTask,
  deleteTask,
  filterByPriority,
  findTaskOrThrow,
  getTasksByStatus,
  listTasks,
  loadTasks,
  saveTasks,
  toggleComplete,
  updateTask,
};
