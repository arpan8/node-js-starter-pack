import { Request, ResponseToolkit } from '@hapi/hapi';
import { BaseController } from './base.controller.js';
import { CreateUserPayload, UpdateUserPayload } from '../types/index.js';
import userService from '../services/user.service.js';

class UserController extends BaseController {
  async create(request: Request, h: ResponseToolkit) {
    const payload = request.payload as CreateUserPayload;
    const serviceResponse = await userService.createUser(payload);

    if (serviceResponse.success && serviceResponse.data) {
      return h.response(serviceResponse.data).code(201);
    }

    return this.handleServiceResponse(serviceResponse, h);
  }

  async getAll(request: Request, h: ResponseToolkit) {
    const serviceResponse = await userService.getAllUsers();
    return this.handleServiceResponse(serviceResponse, h, 200);
  }

  async getById(request: Request, h: ResponseToolkit) {
    const serviceResponse = await userService.getUserById(request.params.id);

    if (!serviceResponse.success || !serviceResponse.data) {
      const errorResponse = { error: serviceResponse.error || 'User not found' };
      return h.response(errorResponse).code(404);
    }

    return h.response(serviceResponse.data).code(200);
  }

  async update(request: Request, h: ResponseToolkit) {
    const payload = request.payload as UpdateUserPayload;
    const serviceResponse = await userService.updateUser(request.params.id, payload);
    return this.handleServiceResponse(serviceResponse, h);
  }

  async delete(request: Request, h: ResponseToolkit) {
    const serviceResponse = await userService.deleteUser(request.params.id);

    if (serviceResponse.success && serviceResponse.data) {
      return h.response(serviceResponse.data).code(200);
    }

    return this.handleServiceResponse(serviceResponse, h);
  }

  protected getSuccessStatus(): number {
    return 201;
  }
}

export default new UserController();
