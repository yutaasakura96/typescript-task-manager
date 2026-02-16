import type { Task } from './types';
export type TaskUpdate = Partial<Task>;
export type TaskPreview = Readonly<Task>;
export type StrictTask = Required<Task>;
export type TaskSummary = Pick<Task, 'id' | 'name' | 'isComplete'>;
export type TaskWithoutId = Omit<Task, 'id'>;
export type TasksByPriority = Record<1 | 2 | 3, Task[]>;
