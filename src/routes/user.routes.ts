import { ServerRoute } from '@hapi/hapi';
import Joi from 'joi';
import userController from '../controllers/user.controller.js';

const userRoutes: ServerRoute[] = [
  {
    method: 'POST',
    path: '/users',
    options: {
      handler: userController.create.bind(userController),
      tags: ['api', 'users'],
      description: 'Create a new user',
      notes: 'Creates a user account with email and name',
      validate: {
        payload: Joi.object({
          email: Joi.string().email().required(),
          name: Joi.string().required()
        })
      }
    },
  },
  {
    method: 'GET',
    path: '/users',
    options: {
      handler: userController.getAll.bind(userController),
      tags: ['api', 'users'],
      description: 'Get all users',
      notes: 'Retrieves a list of all users with their tasks',
    },
  },
  {
    method: 'GET',
    path: '/users/{id}',
    options: {
      handler: userController.getById.bind(userController),
      tags: ['api', 'users'],
      description: 'Get user by ID',
      notes: 'Retrieves a specific user with their tasks',
      validate: {
        params: {
          id: Joi.string().required()
        }
      }
    },
  },
  {
    method: 'PUT',
    path: '/users/{id}',
    options: {
      handler: userController.update.bind(userController),
      tags: ['api', 'users'],
      description: 'Update user by ID',
      notes: 'Updates user information (email and/or name)',
      validate: {
        params: {
          id: Joi.string().required()
        },
        payload: Joi.object({
          email: Joi.string().email(),
          name: Joi.string()
        })
      }
    },
  },
  {
    method: 'DELETE',
    path: '/users/{id}',
    options: {
      handler: userController.delete.bind(userController),
      tags: ['api', 'users'],
      description: 'Delete user by ID',
      notes: 'Deletes a user account and all associated tasks',
      validate: {
        params: {
          id: Joi.string().required()
        }
      }
    },
  },
];

export default userRoutes;
