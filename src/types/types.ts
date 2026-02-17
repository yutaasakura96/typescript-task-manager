export interface Task {
  readonly id: number;
  name: string;
  priority: 1 | 2 | 3;
  isComplete: boolean;
  createdAt: Date;
  description?: string;
  status: TaskStatus;
}

export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export interface SuccessResult {
  status: 'success';
  data: Task;
}

export interface ErrorResult {
  status: 'error';
  message: string;
}

export type TaskResult = SuccessResult | ErrorResult;
