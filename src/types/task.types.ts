import { User } from "./user.types";

// Task types
export interface CreateTaskPayload {
  title: string;
  description?: string;
  userId: string;
  completed?: boolean;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  userId: number;
  user?: User;
  createdAt: Date;
  updatedAt: Date;
}
