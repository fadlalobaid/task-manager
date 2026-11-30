import { Service, signal } from '@angular/core';
export interface Task {
  id: number;
  title: string;
  discrption: string;
  completed: boolean;
  creatat: Date;
}
@Service()
export class TaskService {
  private tasksSignal = signal<Task[]>([
    {
      id: 1,
      title: 'Angular',
      discrption: 'FrameWork FrontEnd',
      completed: true,
      creatat: new Date('2026-02-05'),
    },
    {
      id: 2,
      title: 'js',
      discrption: 'languge program',
      completed: false,
      creatat: new Date('2026-02-05'),
    },
  ]);
  tasks = this.tasksSignal.asReadonly();

  getTask(id: number) {
    return this.tasks().find((task) => task.id === id);
  }
  addTask(title: string, discrption: string) {
    const task: Task = {
      id: this.tasks().length + 1,
      title,
      discrption,
      completed: false,
      creatat: new Date(),
    };

    this.tasksSignal.update((tasks) => [...tasks, task]);

    completedTasks=computed(()={
      return 
    })
  }
}
