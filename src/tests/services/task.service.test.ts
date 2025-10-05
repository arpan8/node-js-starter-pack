import taskService from '../../services/task.service'
import { prismaMock } from '../__mocks__/prisma.mock';
import { mockCreateTaskPayload, mockTask, mockTaskDeleteResponse, mockTaskId, mockTasks, mockUpdateTaskPayload } from '../__mocks__/task.mock';

describe('TaskService', () => {

  it('should return all tasks', async () => {
    prismaMock.task.findMany.mockResolvedValue(mockTasks);
    const result = await taskService.getAllTasks();
    //console.log('should return all tasks', result)
    expect(result).toEqual({success: true, data: mockTasks});
  });

  it('should return a task by id', async () => {
    prismaMock.task.findUnique.mockResolvedValue(mockTask);
    const result = await taskService.getTaskById("101");
    //console.log('should return a task by id', result)
    expect(result).toEqual({success: true, data: mockTask});
  });

  it('should create a new task', async () => {
    prismaMock.task.create.mockResolvedValue(mockTask);
    const result = await taskService.createTask(mockCreateTaskPayload);
    //console.log('should create a new task', result)
    expect(result).toEqual({success: true, data: mockTask});
  });

  it('should update a task', async () => {
    prismaMock.task.update.mockResolvedValue(mockTask);
    const result = await taskService.updateTask(mockTaskId, mockUpdateTaskPayload);
    //console.log('should update a task', result)
    expect(result).toEqual({success: true, data: mockTask});
  });

  it('should delete a task', async () => {
    prismaMock.task.delete.mockResolvedValue(mockTask);
    const result = await taskService.deleteTask(mockTaskId);
    //console.log('should delete a task', result)
    expect(result).toEqual({success: true, data: mockTaskDeleteResponse});
  });
});
