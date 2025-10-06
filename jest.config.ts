import type { JestConfigWithTsJest } from 'ts-jest';

const jestConfig: JestConfigWithTsJest = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '^.+\\.[jt]sx?$': ['ts-jest', { 
      useESM: true,
      tsconfig: {
        // Optional: custom tsconfig for tests
      },
    }],
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  roots: ['<rootDir>/src'], // restrict Jest to src only
  testPathIgnorePatterns: ['/node_modules/', '/dist/'], // ignore compiled output
  modulePathIgnorePatterns: ['/dist/'], // ensure Jest doesn't map mocks from dist
  collectCoverage: true,
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/server.ts',
    '!src/config/**/*',
  ],
  testMatch: ['<rootDir>/src/tests/**/*.test.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup/jest.setup.ts'],
  maxWorkers: 1, // Prevent concurrent tests in DB setups
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
};

export default jestConfig;
