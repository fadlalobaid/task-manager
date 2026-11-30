import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../serveices/task-service';

@Component({
  imports: [RouterLink],
  selector: 'app-task-details',
  styleUrl: './task-details.css',
  templateUrl: './task-details.html',
})


export class TaskDetails {
  route = inject(ActivatedRoute);
  taskService=inject(TaskService)
  taskId = signal<number | null>(null);

  task=computed(()=>{
    const id=this.taskId()
    if(!id) return undefined
    return this.taskService.getTask(id)

  })
  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.taskId.set(+id)
    }
  }
}
