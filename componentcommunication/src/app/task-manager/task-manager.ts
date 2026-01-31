import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { TaskItem } from '../task-item/task-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-manager',
  imports: [CommonModule,FormsModule,TaskItem],
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.scss',
})
export class TaskManager {

  tasks: string[] = ['Buy groceries', 'Clean room', 'Pay bills'];

  // Add a new task
  addTask(task: string) {
    if(task) this.tasks.push(task);
  }

  // Remove task (called by child)
  removeTask(task: string) {
    this.tasks = this.tasks.filter(t => t !== task);
  }


}
