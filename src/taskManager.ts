import type { Task } from './types';

const createTask = (name: string, priority: 1 | 2 | 3): Task => {
  const newTask: Task = {
    id: Date.now(),
    name: name,
    priority: priority,
    isComplete: false,
    createdAt: new Date(),
    description: 'Description',
    status: 'pending',
  };

  return newTask;
};

const tasks: Task[] = [createTask('Task 1', 1), createTask('Task 2', 2), createTask('Task 3', 3)];

const listTasks = (tasks: Task[]): Task[] => {
  return tasks;
};

const filterByPriority = (tasks: Task[], priority: 1 | 2 | 3): Task[] => {
  return tasks.filter((task) => task.priority === priority);
};

const newTask1 = createTask('new task 1', 2);
const newTask2 = createTask('new task 2', 2);
const newTask3 = createTask('new task 3', 3);

tasks.push(newTask1, newTask2, newTask3);

const filteredTasks = filterByPriority(tasks, 1);
console.log(listTasks);
console.log(filteredTasks);
