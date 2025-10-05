import { Task } from "./task.types";

// User types
export interface CreateUserPayload {
  email: string;
  name: string;
}

export interface UpdateUserPayload {
  email?: string;
  name?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  tasks?: Task[];
}
