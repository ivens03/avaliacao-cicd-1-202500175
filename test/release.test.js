const { VERSAO } = require('../src/versao');
const { formatarResultado } = require('../src/formatacao');

describe('Release', () => {
  test('A versão segue o padrão semântico', () => {
    expect(VERSAO).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test('Formata o resultado no padrão brasileiro', () => {
    expect(formatarResultado(1234.5)).toBe('1.234,5');
    expect(formatarResultado(-0.25)).toBe('-0,25');
  });
});
