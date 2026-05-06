import mut from './module.js'; // MUT = Module Under Test

test('Testing sum success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test('Testing div success', () => {
  const expected = 5;
  const got = mut.div(10, 2);
  expect(got).toBe(expected);
});

test('Testing div decimal', () => {
  const expected = 2.5;
  const got = mut.div(5, 2);
  expect(got).toBe(expected);
});

test('Testing div negative', () => {
  const expected = -3;
  const got = mut.div(-6, 2);
  expect(got).toBe(expected);
});

test('Testing div zero', () => {
  const expected = 0;
  const got = mut.div(0, 5);
  expect(got).toBe(expected);
});

test('Testing div by zero', () => {
  const expected = Infinity;
  const got = mut.div(10, 0);
  expect(got).toBe(expected);
});

test('Testing containsNumbers success', () => {
  const expected = true;
  const got = mut.containsNumbers('hello5');
  expect(got).toBe(expected);
});

test('Testing containsNumbers multiple', () => {
  const expected = true;
  const got = mut.containsNumbers('abc123');
  expect(got).toBe(expected);
});

test('Testing containsNumbers false', () => {
  const expected = false;
  const got = mut.containsNumbers('hello');
  expect(got).toBe(expected);
});

test('Testing containsNumbers empty', () => {
  const expected = false;
  const got = mut.containsNumbers('');
  expect(got).toBe(expected);
});

test('Testing containsNumbers spaces', () => {
  const expected = false;
  const got = mut.containsNumbers('hello world');
  expect(got).toBe(expected);
});

test('Testing containsNumbers punctuation', () => {
  const expected = false;
  const got = mut.containsNumbers('hello!');
  expect(got).toBe(expected);
});