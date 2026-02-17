import { Task } from './types/types';

interface Timestamps {
  createdAt: Date;
  updatedAt: Date;
}

interface Auditable {
  createdBy: string;
}

type AuditableTask = Task & Timestamps & Auditable;

type Nullable<T> = {
  [Property in keyof T]: T[Property] | null;
};

type NullableTask = Nullable<Task>;

type Getters<T> = {
  [Property in keyof T]: () => T[Property];
};
type TaskGetters = Getters<Task>;

type TaskAction = 'created' | 'updated' | 'deleted';
type TaskEventName = `task:${TaskAction}`;

const taskEventEmitter: Record<TaskEventName, () => void> = {
  'task:created': () => {
    console.log('Task created event triggered');
  },
  'task:updated': () => {
    console.log('Task updated event triggered');
  },
  'task:deleted': () => {
    console.log('Task deleted event triggered');
  },
};

export { taskEventEmitter };
