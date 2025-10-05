const now = new Date();

export const mockTask = {
  id: 101,
  title: 'Complete project setup',
  description: null,
  completed: false,
  userId: 1,
  createdAt: now,
  updatedAt: now
};
export const mockTasks = [mockTask];

export const mockCreateTaskPayload = {
    title: 'Complete project setup',
    description: 'A starter pack',
    userId: "1",
    completed: false,
}

export const mockUpdateTaskPayload = {
    title: 'Complete Node js project setup',
    description: 'A starter pack for Hapi',
    userId: 1
};

export const mockTaskId = "101"

export const mockTaskDeleteResponse = {
    message: 'Task deleted successfully',
}


