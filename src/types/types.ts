export interface Task {
  readonly id: string;
  name: string;
  priority: 1 | 2 | 3;
  isComplete: boolean;
  createdAt: Date;
  description?: string;
  status: TaskStatus;
}

export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface SuccessResult<T = Task> {
  status: 'success';
  data: T;
}

export interface ErrorResult {
  status: 'error';
  message: string;
}

export type Result<T = Task> = SuccessResult<T> | ErrorResult;
export type TaskResult = Result<Task>;
