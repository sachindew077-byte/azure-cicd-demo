
const assert = require('assert');

const message = 'Hello! My first Azure CI/CD application is running.';

assert.strictEqual(typeof message, 'string');
assert.ok(message.length > 0);

console.log('All tests passed!');
