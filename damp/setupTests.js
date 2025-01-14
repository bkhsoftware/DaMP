// setupTests.js
import '@testing-library/jest-dom';
import 'jest-axe/extend-expect';

process.env.NODE_ENV = 'test';

window.matchMedia = window.matchMedia || function() {
  return {
    matches: false,
    addListener: function() {},
    removeListener: function() {}
  };
};

// Import the worker mock
require('./__mocks__/workerMock');
