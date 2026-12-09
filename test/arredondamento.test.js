const { arredondar } = require('../src/arredondamento');

describe('Arredondamento', () => {
  test('Corrige a imprecisão de ponto flutuante', () => {
    expect(arredondar(0.1 + 0.2)).toBe(0.3);
  });

  test('Respeita a quantidade de casas decimais', () => {
    expect(arredondar(2.345, 2)).toBe(2.35);
    expect(arredondar(10, 2)).toBe(10);
  });
});
