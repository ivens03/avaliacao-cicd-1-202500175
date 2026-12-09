const { power } = require('../src/operacoes/potencia');

test('Deve calcular a potenciação corretamente', () => {
  expect(power(2, 3)).toBe(8);
  expect(power(5, 2)).toBe(25);
  expect(power(3, 0)).toBe(1);
  expect(power(7, -1)).toBeCloseTo(0.142857, 6);
});
