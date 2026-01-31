import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskManager } from './task-manager/task-manager';
import { TaskItem } from './task-item/task-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskManager, TaskItem],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('componentcommunication');
}
