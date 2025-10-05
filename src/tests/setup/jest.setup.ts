import { prismaMock } from '../__mocks__/prisma.mock';

// Path must exactly match the import in UserService
jest.mock('../../config/database', () => ({
  
  __esModule: true,
  default: prismaMock,
}));

beforeAll(() => {
  console.log('Jest setup initialized...');
});

afterAll(() => {
  console.log('Tests completed.');
});
