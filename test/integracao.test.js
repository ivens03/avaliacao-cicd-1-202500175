const calculadora = require('../src/index');

describe('Calculadora (integração)', () => {
  test('Carrega todas as operações da pasta src/operacoes', () => {
    expect(Object.keys(calculadora).length).toBeGreaterThan(0);
    for (const funcao of Object.values(calculadora)) {
      expect(typeof funcao).toBe('function');
    }
  });

  test('As operações funcionam através do módulo principal', () => {
    expect(calculadora.add(2, 3)).toBe(5);
    if (calculadora.multiply) expect(calculadora.multiply(2, 3)).toBe(6);
    if (calculadora.divide) expect(calculadora.divide(6, 3)).toBe(2);
  });
});
