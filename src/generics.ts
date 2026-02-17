import { Task } from './types/types';

const getFirstItemNumber = (arr: number[]): number => {
  return arr[0];
};

const getFirstItemStrings = (strings: string[]): string => {
  return strings[0];
};

const getFirstItem = <T>(arr: T[]): T => {
  return arr[0];
};

const getById = <T extends { id: number }>(arr: T[], id: number): T | undefined => {
  return arr.find((item) => item.id === id);
};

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
