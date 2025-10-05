import { ServerRoute } from '@hapi/hapi';
import Joi from 'joi';
import taskController from '../controllers/task.controller.js';

const taskRoutes: ServerRoute[] = [
  {
    method: 'POST',
    path: '/tasks',
    options: {
      handler: taskController.create.bind(taskController),
      tags: ['api', 'tasks'],
      description: 'Create a new task',
      notes: 'Creates a task for a specific user',
      validate: {
        payload: Joi.object({
          title: Joi.string().required(),
          description: Joi.string(),
          userId: Joi.string().required(),
          completed: Joi.boolean()
        })
      }
    },
  },
  {
    method: 'GET',
    path: '/tasks',
    options: {
      handler: taskController.getAll.bind(taskController),
      tags: ['api', 'tasks'],
      description: 'Get all tasks',
      notes: 'Retrieves a list of all tasks with user information',
    },
  },
  {
    method: 'GET',
    path: '/tasks/{id}',
    options: {
      handler: taskController.getById.bind(taskController),
      tags: ['api', 'tasks'],
      description: 'Get task by ID',
      notes: 'Retrieves a specific task with user information',
      validate: {
        params: {
          id: Joi.string().required()
        }
      }
    },
  },
  {
    method: 'GET',
    path: '/users/{userId}/tasks',
    options: {
      handler: taskController.getByUserId.bind(taskController),
      tags: ['api', 'tasks', 'users'],
      description: 'Get tasks by user ID',
      notes: 'Retrieves all tasks for a specific user',
      validate: {
        params: {
          userId: Joi.string().required()
        }
      }
    },
  },
  {
    method: 'PUT',
    path: '/tasks/{id}',
    options: {
      handler: taskController.update.bind(taskController),
      tags: ['api', 'tasks'],
      description: 'Update task by ID',
      notes: 'Updates task information (title, description, completed status)',
      validate: {
        params: {
          id: Joi.string().required()
        },
        payload: Joi.object({
          title: Joi.string(),
          description: Joi.string(),
          completed: Joi.boolean()
        })
      }
    },
  },
  {
    method: 'DELETE',
    path: '/tasks/{id}',
    options: {
      handler: taskController.delete.bind(taskController),
      tags: ['api', 'tasks'],
      description: 'Delete task by ID',
      notes: 'Deletes a specific task',
      validate: {
        params: {
          id: Joi.string().required()
        }
      }
    },
  },
];

export default taskRoutes;
