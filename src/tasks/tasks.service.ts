import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] {
    return this.tasks;
  }

  create(dto: CreateTaskDto): Task {
    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description ?? '',
      priority: dto.priority,
    };
    this.tasks.push(task);
    return task;
  }
}
