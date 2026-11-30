import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../serveices/task-service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router =inject(Router)
  taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    discrption: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const { title, discrption } = this.taskForm.value;
      if (title && discrption) {
        this.taskService.addTask(title, discrption);
        this.taskForm.reset();
        this.router.navigate(["/"]);
      }
    }
  }
}
