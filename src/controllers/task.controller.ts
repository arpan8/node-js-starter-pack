import { Request, ResponseToolkit } from '@hapi/hapi';
import { BaseController } from './base.controller.js';
import { CreateTaskPayload, UpdateTaskPayload } from '../types/index.js';
import taskService from '../services/task.service.js';

class TaskController extends BaseController {
  async create(request: Request, h: ResponseToolkit) {
    const payload = request.payload as CreateTaskPayload;
    const serviceResponse = await taskService.createTask(payload);

    if (serviceResponse.success && serviceResponse.data) {
      return h.response(serviceResponse.data).code(201);
    }

    return this.handleServiceResponse(serviceResponse, h);
  }

  async getAll(request: Request, h: ResponseToolkit) {
    const serviceResponse = await taskService.getAllTasks();
    return this.handleServiceResponse(serviceResponse, h, 200);
  }

  async getById(request: Request, h: ResponseToolkit) {
    const serviceResponse = await taskService.getTaskById(request.params.id);

    if (!serviceResponse.success || !serviceResponse.data) {
      const errorResponse = { error: serviceResponse.error || 'Task not found' };
      return h.response(errorResponse).code(404);
    }

    return h.response(serviceResponse.data).code(200);
  }

  async getByUserId(request: Request, h: ResponseToolkit) {
    const serviceResponse = await taskService.getTasksByUserId(request.params.userId);
    return this.handleServiceResponse(serviceResponse, h, 200);
  }

  async update(request: Request, h: ResponseToolkit) {
    const payload = request.payload as UpdateTaskPayload;
    const serviceResponse = await taskService.updateTask(request.params.id, payload);
    return this.handleServiceResponse(serviceResponse, h);
  }

  async delete(request: Request, h: ResponseToolkit) {
    const serviceResponse = await taskService.deleteTask(request.params.id);

    if (serviceResponse.success && serviceResponse.data) {
      return h.response(serviceResponse.data).code(200);
    }

    return this.handleServiceResponse(serviceResponse, h);
  }

  protected getSuccessStatus(): number {
    return 201;
  }
}

export default new TaskController();
