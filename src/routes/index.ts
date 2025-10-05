import { ServerRoute } from '@hapi/hapi';
import userRoutes from './user.routes.js';
import taskRoutes from './task.routes.js';

const routes: ServerRoute[] = [
  ...userRoutes,
  ...taskRoutes,
];

export default routes;
