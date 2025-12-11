/// <reference types="jest" />
/// <reference types="node" />

import '@testing-library/jest-dom';

// Mock environment variables for testing
process.env.NEXT_PUBLIC_API_URL = 'http://localhost:3001';
process.env.NODE_ENV = 'test';