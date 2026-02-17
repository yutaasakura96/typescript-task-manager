import { readFileSync, writeFileSync } from 'node:fs';
import { v4 as uuidv4 } from 'uuid';
import type { Task, TaskStatus, TaskResult } from './types/types';
import type { TaskWithoutId, TasksByPriority } from './types/utility-types';
import { isTask } from './narrowing';

const FILE_PATH = process.env.TASKS_FILE_PATH || './tasks.json';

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

    // Validate each task using type guard - much safer than casting with 'as'
    return parsed.filter(isTask);
  } catch {
    return [];
  }
};

const findTaskOrThrow = (tasks: Task[], id: string): Task => {
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Task with id ${id} not found`);
  }
  return task;
};

const createTask = (taskInput: TaskWithoutId): Task => {
  const tasks = loadTasks();

  const newTask: Task = {
    id: uuidv4(),
    ...taskInput,
    isComplete: false,
    createdAt: new Date(),
    status: 'pending',
  };

  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

const updateTask = (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): TaskResult => {
  try {
    const tasks = loadTasks();
    const task = findTaskOrThrow(tasks, id);
    Object.assign(task, updates);
    saveTasks(tasks);
    return {
      status: 'success',
      data: task,
    };
  } catch (error) {
    return {
      status: 'error',
      message: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};

const deleteTask = (id: string): TaskResult => {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return {
      status: 'error',
      message: `Task with id ${id} not found`,
    };
  }

  const updatedTasks = tasks.filter((t) => t.id !== id);
  saveTasks(updatedTasks);
  
  return {
    status: 'success',
    data: task,
  };
};

const toggleComplete = (id: string): Task => {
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
