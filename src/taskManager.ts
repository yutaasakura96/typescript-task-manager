import { readFileSync, writeFileSync } from 'node:fs';
import type { Task, TaskStatus } from './types/types';
import type { TaskWithoutId, TasksByPriority } from './types/utility-types';

const FILE_PATH = './tasks.json';

const isValidTask = (task: unknown): task is Task => {
  if (typeof task !== 'object' || task === null) return false;

  const t = task as Record<string, unknown>;

  if (
    typeof t.id !== 'number' ||
    typeof t.name !== 'string' ||
    (t.priority !== 1 && t.priority !== 2 && t.priority !== 3) ||
    typeof t.isComplete !== 'boolean' ||
    (typeof t.createdAt !== 'string' && !(t.createdAt instanceof Date)) ||
    typeof t.status !== 'string'
  ) {
    return false;
  }

  const validStatuses = ['pending', 'in-progress', 'completed'];
  if (!validStatuses.includes(t.status)) {
    return false;
  }

  return true;
};

const saveTasks = (tasks: Task[]): void => {
  writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};

const loadTasks = (): Task[] => {
  try {
    const data = readFileSync(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(data);

    if (!Array.isArray(parsed)) {
      return [];
    }

    // Validate each task and filter out invalid ones
    return parsed.filter(isValidTask);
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

const createTask = (taskInput: TaskWithoutId): Task => {
  const tasks = loadTasks();

  const newTask: Task = {
    id: Date.now(),
    ...taskInput,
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

const groupByPriority = (tasks: Task[]): TasksByPriority => {
  return tasks.reduce<TasksByPriority>(
    (acc, task) => {
      acc[task.priority].push(task);
      return acc;
    },
    { 1: [], 2: [], 3: [] },
  );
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
