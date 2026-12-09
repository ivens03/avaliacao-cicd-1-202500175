const fs = require('fs');
const path = require('path');

// Carrega todas as operações disponíveis na pasta src/operacoes
const pasta = path.join(__dirname, 'operacoes');
const calculadora = {};

for (const arquivo of fs.readdirSync(pasta).filter((f) => f.endsWith('.js')).sort()) {
  Object.assign(calculadora, require(path.join(pasta, arquivo)));
}

module.exports = calculadora;
