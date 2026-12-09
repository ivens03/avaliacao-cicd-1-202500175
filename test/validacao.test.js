const { validarNumeros } = require('../src/validacao');

describe('Validação de entrada', () => {
  test('Aceita números válidos', () => {
    expect(validarNumeros(1, -2, 3.5)).toBe(true);
  });

  test('Rejeita valores que não são números', () => {
    expect(() => validarNumeros(1, '2')).toThrow(TypeError);
    expect(() => validarNumeros(NaN)).toThrow(TypeError);
    expect(() => validarNumeros(Infinity)).toThrow(TypeError);
  });
});
