// Formata o resultado no padrão brasileiro (ex.: 1.234,5)
function formatarResultado(valor) {
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: 10 });
}

module.exports = { formatarResultado };
