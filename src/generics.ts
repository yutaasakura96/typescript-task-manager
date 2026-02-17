const getFirstItemNumber = (arr: number[]): number => {
  return arr[0];
};

const getFirstItemStrings = (strings: string[]): string => {
  return strings[0];
};

const getFirstItem = <T>(arr: T[]): T => {
  return arr[0];
};

// Generic version returning Result type
const getById = <T extends { id: number }>(arr: T[], id: number): T | undefined => {
  return arr.find((item) => item.id === id);
};

// Enhanced version with Result type
interface Result<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
}

const getByIdSafe = <T extends { id: number }>(arr: T[], id: number): Result<T> => {
  const item = arr.find((item) => item.id === id);
  if (item) {
    return {
      status: 'success',
      data: item,
    };
  }
  return {
    status: 'error',
    message: `Item with id ${id} not found`,
  };
};

/*
// Example/test:

type Task = {
  id: number;
  name: string;
  priority: number;
  isComplete: boolean;
  createdAt: string;
  status: string;
};

// A sample array, e.g. imported from tasks.json
const tasks: Task[] = [
  { id: 1, name: "Example 1", priority: 1, isComplete: false, createdAt: "", status: "pending" },
  { id: 2, name: "Example 2", priority: 2, isComplete: true, createdAt: "", status: "done" },
];

const found = getById(tasks, 1); // Works!

const strings = ["a", "b", "c"];
// @ts-expect-error
const err = getById(strings, 1); // Error! string does not have an id property
*/

interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

type TaskResponse = ApiResponse<Task>;
type TaskListResponse = ApiResponse<Task[]>;

const wrapResponse = <T>(value: T): ApiResponse<T> => {
  return {
    data: value,
    success: true,
  };
};
