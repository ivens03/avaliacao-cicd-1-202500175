const { add } = require('../src/operacoes/soma');

test('Deve adicionar dois números corretamente', () => {
  expect(add(1, 2)).toBe(3);
  expect(add(-1, 1)).toBe(0);
});
