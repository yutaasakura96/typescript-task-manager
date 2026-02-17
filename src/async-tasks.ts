import { readFile, writeFile } from 'node:fs/promises';
import { v4 as uuidv4 } from 'uuid';
import { isTask } from './narrowing';
import type { Task, TaskResult, TaskStatus } from './types/types';
import type { TasksByPriority, TaskInput, TaskUpdateInput } from './types/utility-types';

const FILE_PATH = process.env.TASKS_FILE_PATH || './tasks.json';

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  if (error && typeof error === 'object' && 'message' in error) {
    return String(error.message);
  }

  return 'Unknown error occurred';
};

const saveTasks = async (tasks: Task[]): Promise<void> => {
  await writeFile(FILE_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
};

const loadTasks = async (): Promise<Task[]> => {
  try {
    const data = await readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(data);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isTask);
  } catch (error) {
    const message = getErrorMessage(error);
    console.error(`Failed to load tasks: ${message}`);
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

const createTask = async (taskInput: TaskInput): Promise<TaskResult> => {
  try {
    const tasks = await loadTasks();

    const newTask: Task = {
      id: uuidv4(),
      ...taskInput,
      isComplete: false,
      createdAt: new Date(),
      status: 'pending',
    };

    tasks.push(newTask);
    await saveTasks(tasks);
    return {
      status: 'success',
      data: newTask,
    };
  } catch (error) {
    return {
      status: 'error',
      message: getErrorMessage(error),
    };
  }
};

const updateTask = async (id: string, updates: TaskUpdateInput): Promise<TaskResult> => {
  try {
    const tasks = await loadTasks();
    const task = findTaskOrThrow(tasks, id);
    Object.assign(task, updates);
    await saveTasks(tasks);
    return {
      status: 'success',
      data: task,
    };
  } catch (error) {
    return {
      status: 'error',
      message: getErrorMessage(error),
    };
  }
};

const deleteTask = async (id: string): Promise<TaskResult> => {
  try {
    const tasks = await loadTasks();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      return {
        status: 'error',
        message: `Task with id ${id} not found`,
      };
    }

    const updatedTasks = tasks.filter((t) => t.id !== id);
    await saveTasks(updatedTasks);

    return {
      status: 'success',
      data: task,
    };
  } catch (error) {
    return {
      status: 'error',
      message: getErrorMessage(error),
    };
  }
};

const toggleComplete = async (id: string): Promise<TaskResult> => {
  try {
    const tasks = await loadTasks();
    const task = findTaskOrThrow(tasks, id);
    task.isComplete = !task.isComplete;
    task.status = task.isComplete ? 'completed' : 'pending';
    await saveTasks(tasks);
    return {
      status: 'success',
      data: task,
    };
  } catch (error) {
    return {
      status: 'error',
      message: getErrorMessage(error),
    };
  }
};

const listTasks = async (): Promise<Task[]> => {
  return await loadTasks();
};

const getTasksByStatus = async (status: TaskStatus): Promise<Task[]> => {
  const tasks = await loadTasks();
  return tasks.filter((task) => task.status === status);
};

const filterByPriority = async (priority: 1 | 2 | 3): Promise<Task[]> => {
  const tasks = await loadTasks();
  return tasks.filter((task) => task.priority === priority);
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

interface Settings {
  theme?: string;
  language?: string;
  [key: string]: unknown;
}

const getTaskSummary = async (): Promise<[Task[], Settings]> => {
  try {
    const SETTINGS_PATH = './settings.json';

    const [tasks, settingsData]: [Task[], string] = await Promise.all([
      loadTasks(),
      readFile(SETTINGS_PATH, 'utf-8'),
    ]);

    const settings: Settings = JSON.parse(settingsData);

    return [tasks, settings];
  } catch (error) {
    const message = getErrorMessage(error);
    console.error(`Failed to get task summary: ${message}`);
    return [[], {}];
  }
};

export {
  createTask,
  deleteTask,
  filterByPriority,
  findTaskOrThrow,
  getErrorMessage,
  getTaskSummary,
  getTasksByStatus,
  listTasks,
  loadTasks,
  saveTasks,
  toggleComplete,
  updateTask,
};
