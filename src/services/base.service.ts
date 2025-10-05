import { ServiceResponse } from '../types/index.js';

export abstract class BaseService {
  protected async handleOperation<T>(operation: () => Promise<T>): Promise<ServiceResponse<T>> {
    try {
      const data = await operation();
      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: (error as Error).message,
      };
    }
  }
}
