// Corrige a imprecisão de ponto flutuante (ex.: 0.1 + 0.2)
function arredondar(valor, casas = 10) {
  const fator = 10 ** casas;
  return Math.round((valor + Number.EPSILON) * fator) / fator;
}

module.exports = { arredondar };
