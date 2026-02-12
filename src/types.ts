interface Task {
  readonly id: number;
  name: string;
  priority: 1 | 2 | 3;
  isComplete: boolean;
  createdAt: Date;
  description?: string;
  status: TaskStatus;
}

type TaskStatus = 'pending' | 'in-progress' | 'completed';
