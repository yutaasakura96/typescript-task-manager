import type { Task } from './types/types';
const printTaskInfo = (task: Task | string): void => {
  if (typeof task === 'string') {
    console.log(`Task name: ${task}`);
  } else {
    console.log(`Task name: ${task.name}`);
  }
};

const processDate = (value: Date | string): string => {
  if (value instanceof Date) {
    return value.toISOString();
  } else {
    const parsedDate = new Date(value);
    return parsedDate.toISOString();
  }
};

const isTask = (value: unknown): value is Task => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const obj = value as Record<string, unknown>;

  return (
    'id' in obj &&
    'name' in obj &&
    'isComplete' in obj &&
    'priority' in obj &&
    'status' in obj &&
    'createdAt' in obj &&
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.isComplete === 'boolean' &&
    (obj.priority === 1 || obj.priority === 2 || obj.priority === 3) &&
    (obj.status === 'pending' || obj.status === 'in-progress' || obj.status === 'completed')
  );
};

export { isTask, printTaskInfo, processDate };
