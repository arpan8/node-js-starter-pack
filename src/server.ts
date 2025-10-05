import 'dotenv/config';
import Hapi from '@hapi/hapi';
import Joi from 'joi';
import routes from './routes/index.js';
import loggingPlugin from './plugins/logging.plugin.js';
import prisma from './config/database.js';

const swaggerOptions = {
  info: {
    title: 'Hapi.js API with Prisma and PostgreSQL',
    version: '1.0.0',
    description: 'REST API for User and Task management',
  },
  basePath: '/api',
  grouping: 'tags',
  tags: [
    {
      name: 'users',
      description: 'User management endpoints',
    },
    {
      name: 'tasks',
      description: 'Task management endpoints',
    },
  ],
};

const init = async (): Promise<void> => {
  const server = Hapi.server({
    port: process.env.PORT || 7000,
    host: 'localhost',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });


  // Configure Joi as validator
  server.validator(Joi)

  // Register plugins
  await server.register([
    (await import('@hapi/inert')).default,
    (await import('@hapi/vision')).default,
    {
      plugin: (await import('hapi-swagger')).default,
      options: swaggerOptions,
    },
    {
      plugin: loggingPlugin,
    },
  ]);

  // Register API plugin with /api prefix
  await server.register({
    plugin: {
      name: 'api',
      version: '1.0.0',
      register: async (server: Hapi.Server) => {
        server.route(routes);
      },
    },
    options: {},
    routes: {
      prefix: '/api',
    },
  });

  // Health check route
  server.route({
    method: 'GET',
    path: '/',
    handler: (request, h) => {
      return h.response({
        message: 'Hapi.js server with Prisma and PostgreSQL',
        status: 'running',
        docs: `${server.info.uri}/documentation`,
      }).code(200);
    },
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    console.log('Shutting down server...');
    await prisma.$disconnect();
    await server.stop({ timeout: 10000 });
    console.log('Server stopped');
    process.exit(0);
  });

  await server.start();
  console.log(`Server running on ${server.info.uri}`);
  console.log(`API documentation available at ${server.info.uri}/documentation`);
};

process.on('unhandledRejection', (err) => {
  console.log(err);
  process.exit(1);
});

init();
