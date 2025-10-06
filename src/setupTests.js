import 'vitest-dom/extend-expect';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Cleanup the DOM after each test
afterEach(() => {
    cleanup();
});
