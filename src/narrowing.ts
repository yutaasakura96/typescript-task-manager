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
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'isComplete' in value &&
    typeof (value as any).id === 'number' &&
    typeof (value as any).name === 'string' &&
    typeof (value as any).isComplete === 'boolean'
  ) {
    return true;
  }

  return false;
};

export { isTask, printTaskInfo, processDate };
