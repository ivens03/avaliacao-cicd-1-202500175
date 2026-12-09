const { squareRoot } = require('../src/operacoes/raiz');

describe('Raiz quadrada', () => {
  test('Deve calcular a raiz quadrada corretamente', () => {
    expect(squareRoot(9)).toBe(3);
    expect(squareRoot(2)).toBeCloseTo(1.414214, 6);
  });

  test('Deve lançar erro para número negativo', () => {
    expect(() => squareRoot(-4)).toThrow('Raiz de número negativo não é permitida.');
  });
});
