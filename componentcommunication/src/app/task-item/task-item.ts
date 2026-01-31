import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-task-item',
  imports: [CommonModule,FormsModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {

  @Input() task!: string;  // receive task from parent
  @Output() deleteTask: EventEmitter<string> = new EventEmitter<string>();

  onDelete() {
    this.deleteTask.emit(this.task); // send task back to parent
  }

}
