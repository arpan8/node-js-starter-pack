import { Request, ResponseToolkit } from '@hapi/hapi';
import { ServiceResponse, APIResponse } from '../types/index.js';

export abstract class BaseController {
  protected handleServiceResponse<T>(
    serviceResponse: ServiceResponse<T>,
    h: ResponseToolkit,
    successStatus?: number
  ) {
    if (serviceResponse.success && serviceResponse.data) {
      return h.response(serviceResponse.data).code(successStatus || this.getSuccessStatus());
    }

    const errorResponse: APIResponse<any> = {
      error: serviceResponse.error || 'An error occurred',
    };
    return h.response(errorResponse).code(this.getErrorStatus());
  }

  protected getSuccessStatus(): number {
    return 200;
  }

  protected getErrorStatus(): number {
    return 400;
  }
}
