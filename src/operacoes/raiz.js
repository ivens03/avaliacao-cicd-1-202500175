// Função de raiz quadrada
function squareRoot(valor) {
  if (valor < 0) {
    throw new Error('Raiz de número negativo não é permitida.');
  }
  return Math.sqrt(valor);
}

module.exports = { squareRoot };
