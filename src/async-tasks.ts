import { readFile, writeFile } from 'node:fs/promises';
import { v4 as uuidv4 } from 'uuid';
import type { Task, TaskStatus, TaskResult } from './types/types';
import type { TaskWithoutId, TasksByPriority } from './types/utility-types';
import { isTask } from './narrowing';

const FILE_PATH = process.env.TASKS_FILE_PATH || './tasks.json';

/**
 * Async version of saveTasks using fs.promises.writeFile
 * Notice the explicit Promise<void> return type
 */
const saveTasks = async (tasks: Task[]): Promise<void> => {
  await writeFile(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};

/**
 * Async version of loadTasks using fs.promises.readFile
 * Notice the explicit Promise<Task[]> return type
 */
const loadTasks = async (): Promise<Task[]> => {
  try {
    const data = await readFile(FILE_PATH, 'utf-8');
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

/**
 * Helper function - doesn't need async since it doesn't do I/O
 */
const findTaskOrThrow = (tasks: Task[], id: string): Task => {
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Task with id ${id} not found`);
  }
  return task;
};

/**
 * Notice how createTask must now be async and use await
 * because it calls loadTasks() and saveTasks()
 */
const createTask = async (taskInput: TaskWithoutId): Promise<Task> => {
  const tasks = await loadTasks(); // Must await here

  const newTask: Task = {
    id: uuidv4(),
    ...taskInput,
    isComplete: false,
    createdAt: new Date(),
    status: 'pending',
  };

  tasks.push(newTask);
  await saveTasks(tasks); // Must await here
  return newTask;
};

/**
 * updateTask is now async and returns Promise<TaskResult>
 * The async keyword propagates up the call chain!
 */
const updateTask = async (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<TaskResult> => {
  try {
    const tasks = await loadTasks(); // Must await
    const task = findTaskOrThrow(tasks, id);
    Object.assign(task, updates);
    await saveTasks(tasks); // Must await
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

/**
 * deleteTask is now async - see how async propagates?
 */
const deleteTask = async (id: string): Promise<TaskResult> => {
  const tasks = await loadTasks(); // Must await
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return {
      status: 'error',
      message: `Task with id ${id} not found`,
    };
  }

  const updatedTasks = tasks.filter((t) => t.id !== id);
  await saveTasks(updatedTasks); // Must await
  
  return {
    status: 'success',
    data: task,
  };
};

/**
 * toggleComplete must be async now too
 */
const toggleComplete = async (id: string): Promise<Task> => {
  const tasks = await loadTasks(); // Must await
  const task = findTaskOrThrow(tasks, id);
  task.isComplete = !task.isComplete;
  task.status = task.isComplete ? 'completed' : 'pending';
  await saveTasks(tasks); // Must await
  return task;
};

/**
 * Even simple functions like listTasks become async
 * because they call an async function
 */
const listTasks = async (): Promise<Task[]> => {
  return await loadTasks(); // Must await
};

/**
 * getTasksByStatus is now async
 */
const getTasksByStatus = async (status: TaskStatus): Promise<Task[]> => {
  const tasks = await loadTasks(); // Must await
  return tasks.filter((task) => task.status === status);
};

/**
 * filterByPriority is now async
 */
const filterByPriority = async (priority: 1 | 2 | 3): Promise<Task[]> => {
  const tasks = await loadTasks(); // Must await
  return tasks.filter((task) => task.priority === priority);
};

/**
 * groupByPriority doesn't call loadTasks directly,
 * so it can remain synchronous - it just processes the tasks array
 */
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
