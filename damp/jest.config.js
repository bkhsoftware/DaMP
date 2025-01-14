// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
    '\\.(gif|ttf|eot|svg|png)$': '<rootDir>/__mocks__/fileMock.js',
    '\\.worker\\.js$': '<rootDir>/__mocks__/workerMock.js'
  },
  setupFiles: ['<rootDir>/setupJest.js'],
  setupFilesAfterEnv: ['<rootDir>/setupTests.js'],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['babel-jest', { rootMode: 'upward' }]
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(axios|web-worker)/)'
  ],
  moduleDirectories: [
    'node_modules',
    'src',
    '__mocks__'
  ],
  testPathIgnorePatterns: ['/node_modules/', '/build/'],
  roots: [
    '<rootDir>/src',
    '<rootDir>'
  ]
};
