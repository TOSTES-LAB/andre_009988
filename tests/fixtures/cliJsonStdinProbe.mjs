const iterate = process.stdin[Symbol.asyncIterator];
process.stdin[Symbol.asyncIterator] = function (...args) {
  process.stderr.write("QORVEX_TEST_STDIN_READ\n");
  return iterate.apply(this, args);
};
