const { subtract } = require('../src/operacoes/subtracao');

test('Deve subtrair dois números corretamente', () => {
  expect(subtract(5, 2)).toBe(3);
  expect(subtract(10, 20)).toBe(-10);
});
