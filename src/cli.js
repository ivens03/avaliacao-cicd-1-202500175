// Uso: node src/cli.js <operacao> <a> [b]   ex.: node src/cli.js add 2 3
const calculadora = require('./index');

const [operacao, ...args] = process.argv.slice(2);
const funcao = calculadora[operacao];

if (!funcao) {
  console.log(`Operações disponíveis: ${Object.keys(calculadora).join(', ')}`);
  process.exit(operacao ? 1 : 0);
}

console.log(funcao(...args.map(Number)));
