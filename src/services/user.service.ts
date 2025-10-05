import prisma from '../config/database.js';
import { BaseService } from './base.service.js';
import { CreateUserPayload, UpdateUserPayload, ServiceResponse, User } from '../types/index.js';

class UserService extends BaseService {
  async createUser(data: CreateUserPayload): Promise<ServiceResponse<User>> {
    return this.handleOperation(async () => {
      const user = await prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
        },
      });
      return user;
    });
  }

  async getAllUsers(): Promise<ServiceResponse<User[]>> {
    return this.handleOperation(async () => {
      const users = await prisma.user.findMany({
        include: {
          tasks: true,
        },
      });
      return users;
    });
  }

  async getUserById(id: string): Promise<ServiceResponse<User>> {
    return this.handleOperation(async () => {
      const user = await prisma.user.findUnique({
        where: { id: parseInt(id) },
        include: {
          tasks: true,
        },
      });

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    });
  }

  async updateUser(id: string, data: UpdateUserPayload): Promise<ServiceResponse<User>> {
    return this.handleOperation(async () => {
      const user = await prisma.user.update({
        where: { id: parseInt(id) },
        data: {
          email: data.email,
          name: data.name,
        },
      });
      return user;
    });
  }

  async deleteUser(id: string): Promise<ServiceResponse<{ message: string }>> {
    return this.handleOperation(async () => {
      await prisma.user.delete({
        where: { id: parseInt(id) },
      });
      return { message: 'User deleted successfully' };
    });
  }
}

export default new UserService();
