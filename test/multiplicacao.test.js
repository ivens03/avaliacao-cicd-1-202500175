const { multiply } = require('../src/operacoes/multiplicacao');

test('Deve multiplicar dois números corretamente', () => {
  expect(multiply(3, 4)).toBe(12);
  expect(multiply(-3, 4)).toBe(-12);
});
