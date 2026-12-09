// Garante que todos os valores informados são números válidos
function validarNumeros(...valores) {
  for (const valor of valores) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      throw new TypeError(`Valor inválido: ${valor}`);
    }
  }
  return true;
}

module.exports = { validarNumeros };
