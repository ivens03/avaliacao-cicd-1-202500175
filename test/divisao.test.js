const { divide } = require('../src/operacoes/divisao');

describe('Divisão', () => {
  test('Deve dividir dois números corretamente', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(9, 3)).toBe(3);
  });

  test('Deve lançar erro ao tentar dividir por zero', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero não é permitida.');
  });
});
