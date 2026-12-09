# avaliacao-cicd-1-202500175

Avaliação final de **Integração e Entrega Contínua**. Aluno: **Ivens Magno**, matrícula **1-202500175**.

Este repositório implementa o fluxo do grafo `GIT-GRAPH-Q1` com uma calculadora em JavaScript. As branches são `main`, `hotfix`, `develop`, `featureA`, `featureB` e `release`. Cada nó do grafo virou um commit que adiciona um arquivo do projeto, e os merges seguem a mesma ordem do grafo.

## Nós do grafo × arquivos

| Nó do grafo | Branch | Arquivo adicionado |
|---|---|---|
| 01 | main | estrutura do projeto + `src/operacoes/soma.js` |
| 02 | hotfix | `src/validacao.js` |
| 03 | hotfix | `test/validacao.test.js` |
| 04 | develop | `src/operacoes/subtracao.js` |
| 05 | featureB | `src/operacoes/multiplicacao.js` |
| 06 | featureB | `test/multiplicacao.test.js` |
| 07 | hotfix | `src/arredondamento.js` |
| 08 | hotfix | `test/arredondamento.test.js` |
| 09 | develop | `test/subtracao.test.js` |
| 10 | featureB | `src/operacoes/divisao.js` |
| 11 | featureB | `test/divisao.test.js` |
| 12 | featureA | `src/operacoes/potencia.js` |
| 13 | featureA | `test/potencia.test.js` |
| 14 | featureB | `src/operacoes/raiz.js` |
| 15 | release | `src/versao.js` |
| 16 | release | `src/formatacao.js` |
| 17 | main | `test/soma.test.js` |
| 18 | release | `test/release.test.js` |
| 19 | featureB | `test/raiz.test.js` |
| 20 | featureB | `test/integracao.test.js` |
| 21 | main | `src/cli.js` |

Merges, na ordem: `hotfix → main`, `hotfix → develop`, `featureA → develop`, `main → release`, `release → develop`, `featureB → develop`, `develop → main`.

## Rodar

```sh
npm install
npm test                    # testes unitários (Jest)
node src/cli.js add 2 3     # na main
```

O pipeline `.github/workflows/ci.yml` instala as dependências e roda os testes em cada push.
