import prisma from '../config/database.js';
import { BaseService } from './base.service.js';
import { CreateTaskPayload, UpdateTaskPayload, ServiceResponse, Task } from '../types/index.js';

class TaskService extends BaseService {
  async createTask(data: CreateTaskPayload): Promise<ServiceResponse<Task>> {
    return this.handleOperation(async () => {
      const task = await prisma.task.create({
        data: {
          title: data.title,
          description: data.description,
          completed: data.completed || false,
          userId: parseInt(data.userId),
        },
        include: {
          user: true,
        },
      });
      return task;
    });
  }

  async getAllTasks(): Promise<ServiceResponse<Task[]>> {
    return this.handleOperation(async () => {
      const tasks = await prisma.task.findMany({
        include: {
          user: true,
        },
      });
      return tasks;
    });
  }

  async getTaskById(id: string): Promise<ServiceResponse<Task>> {
    return this.handleOperation(async () => {
      const task = await prisma.task.findUnique({
        where: { id: parseInt(id) },
        include: {
          user: true,
        },
      });

      if (!task) {
        throw new Error('Task not found');
      }

      return task;
    });
  }

  async getTasksByUserId(userId: string): Promise<ServiceResponse<Task[]>> {
    return this.handleOperation(async () => {
      const tasks = await prisma.task.findMany({
        where: { userId: parseInt(userId) },
        include: {
          user: true,
        },
      });
      return tasks;
    });
  }

  async updateTask(id: string, data: UpdateTaskPayload): Promise<ServiceResponse<Task>> {
    return this.handleOperation(async () => {
      const task = await prisma.task.update({
        where: { id: parseInt(id) },
        data: {
          title: data.title,
          description: data.description,
          completed: data.completed,
        },
        include: {
          user: true,
        },
      });
      return task;
    });
  }

  async deleteTask(id: string): Promise<ServiceResponse<{ message: string }>> {
    return this.handleOperation(async () => {
      await prisma.task.delete({
        where: { id: parseInt(id) },
      });
      return { message: 'Task deleted successfully' };
    });
  }
}

export default new TaskService();
