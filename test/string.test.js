const { reverse } = require('../src/utils/string');

// Simple test runner
function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
  console.log('✓ ' + message);
}

// Tests
console.log('Running string.reverse tests...\n');

assert(reverse('hello') === 'olleh', 'reverses normal string');
assert(reverse('') === '', 'handles empty string');
assert(reverse(null) === '', 'handles null');
assert(reverse(undefined) === '', 'handles undefined');
assert(reverse('a') === 'a', 'handles single character');
assert(reverse('racecar') === 'racecar', 'handles palindrome');

console.log('\n✅ All tests passed!');
