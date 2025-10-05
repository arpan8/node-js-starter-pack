// Export types from separate files
export * from './user.types.js';
export * from './task.types.js';

// Service response types
export interface ServiceResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

// API Response types
export interface APIResponse<T = any> {
  error?: string;
  data?: T;
}
