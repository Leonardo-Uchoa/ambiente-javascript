# Ambiente de desenvolvimento JavaScript

Projeto acadêmico da disciplina de Engenharia de Software, dedicado à preparação de um ambiente de desenvolvimento JavaScript com qualidade de código, dependências reproduzíveis e proteção de commits.

## Objetivo

Configurar e demonstrar gerenciamento de dependências, formatação automática, organização de imports, análise estática e verificações antes dos commits. O projeto também inclui testes unitários das funções de cálculo.

## Tecnologias e justificativas

| Tecnologia         | Responsabilidade                                    | Por que escolhemos                                                                          |
| ------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Node.js            | Executa JavaScript fora do navegador.               | Possui suporte ao ecossistema npm e oferece ferramentas nativas, como o executor de testes. |
| npm                | Instala dependências e executa scripts.             | Integra-se ao Node.js e utiliza o `package-lock.json` para reproduzir instalações.          |
| Lodash             | Biblioteca de funções utilitárias.                  | Permite demonstrar a instalação e utilização de uma dependência externa real.               |
| Prettier           | Padroniza a formatação do código.                   | Separa a responsabilidade de formatação da análise estática e oferece configuração simples. |
| ESLint             | Analisa estaticamente o código.                     | Permite configurar regras, severidades e plugins, além de realizar correções automáticas.   |
| Simple Import Sort | Organiza imports e exports.                         | Integra a organização automática ao próprio ESLint, sem um comando adicional.               |
| Husky              | Gerencia Git Hooks.                                 | Facilita configurar e compartilhar o hook `pre-commit` com a equipe.                        |
| lint-staged        | Executa tarefas em arquivos preparados para commit. | Evita verificar todo o repositório a cada commit para as tarefas de lint e formatação.      |
| Node Test Runner   | Executa testes unitários.                           | É nativo do Node.js e atende ao projeto sem dependências extras.                            |
| Git e GitHub       | Versionamento e hospedagem do repositório.          | Permitem colaboração, histórico de alterações e compartilhamento das configurações.         |

Utilizamos ES Modules (`import` e `export`) para padronizar a estrutura modular do JavaScript.

As dependências `@eslint/js`, `globals` e `eslint-config-prettier` complementam o ESLint: oferecem regras recomendadas, reconhecem variáveis globais do Node.js e desativam regras de estilo que possam conflitar com o Prettier.

### Alternativas consideradas

- **Runtime:** Deno ou Bun.
- **Dependências:** Yarn ou pnpm.
- **Formatação:** Biome ou dprint.
- **Linter:** Biome ou Oxlint.
- **Imports:** eslint-plugin-import ou Biome.
- **Git Hooks:** hooks nativos ou Lefthook.
- **Testes:** Jest, Vitest ou Mocha.

A combinação de ferramentas especializadas foi escolhida para demonstrar separadamente cada responsabilidade. Biome poderia reduzir a quantidade de ferramentas, mas o conjunto adotado facilita a explicação individual de cada requisito da atividade.

## Instalação e execução

Ambiente utilizado durante a validação: Garuda Linux, Node.js 26 e Git. Recomenda-se utilizar Node.js 26 para reproduzir o ambiente do projeto.

```bash
git clone https://github.com/Leonardo-Uchoa/ambiente-javascript.git
cd ambiente-javascript
npm ci
npm start
```

O comando `npm ci` instala as versões registradas no lockfile. A instalação também executa o script `prepare`, responsável por configurar o Husky.

Saída da aplicação:

```text
Arquivo: index.js
Resultado da soma: 15
Dobro do resultado: 30
```

## Scripts disponíveis

| Comando                | Função                                                            |
| ---------------------- | ----------------------------------------------------------------- |
| `npm start`            | Executa a aplicação.                                              |
| `npm run format`       | Formata os arquivos com Prettier.                                 |
| `npm run format:check` | Verifica a formatação sem modificar os arquivos.                  |
| `npm run lint`         | Executa análise estática e verifica os imports.                   |
| `npm run lint:fix`     | Corrige automaticamente os problemas corrigíveis.                 |
| `npm run lint:staged`  | Executa as verificações sobre os arquivos preparados para commit. |
| `npm test`             | Executa os testes unitários.                                      |

## Estrutura do projeto

```text
ambiente-javascript/
├── .husky/
│   └── pre-commit
├── src/
│   ├── calculos.js
│   └── index.js
├── tests/
│   └── calculos.test.js
├── .gitignore
├── .lintstagedrc.json
├── .prettierignore
├── .prettierrc.json
├── eslint.config.js
├── package-lock.json
├── package.json
└── README.md
```

- `package.json`: informações do projeto, dependências e scripts.
- `package-lock.json`: versões resolvidas da árvore de dependências.
- `eslint.config.js`: regras de análise estática, integração com Prettier e organização dos imports.
- `.prettierrc.json`: padrões de formatação.
- `.prettierignore`: arquivos excluídos da formatação.
- `.gitignore`: arquivos e diretórios não versionados, como `node_modules/`.
- `.lintstagedrc.json`: tarefas executadas nos arquivos preparados para commit.
- `.husky/pre-commit`: inicia as verificações automáticas antes do commit.
- `src/`: implementação e funções do programa.
- `tests/`: testes automatizados.

## Proteção de commits

O fluxo configurado é:

1. O desenvolvedor prepara as alterações com `git add`.
2. Ao executar `git commit`, o Husky aciona o lint-staged.
3. O ESLint corrige o que for possível, inclusive a ordem dos imports, e o Prettier ajusta a formatação dos arquivos preparados.
4. Se essas verificações passarem, o executor de testes unitários é acionado.
5. O commit é permitido somente se todos os comandos concluírem com sucesso; falhas não corrigíveis ou testes reprovados bloqueiam o commit.

Para verificar o projeto manualmente:

```bash
npm run format:check
npm run lint
npm test
```

Os quatro testes unitários verificam o dobro, o triplo, o dobro de zero e o triplo de um número negativo. Na execução local registrada, todos passaram.

Os hooks são locais e podem ser ignorados pelo usuário. Uma melhoria futura é configurar integração contínua no GitHub Actions e exigir verificações na branch principal.

## Documentação oficial

- [Node.js](https://nodejs.org/)
- [npm](https://docs.npmjs.com/)
- [Prettier](https://prettier.io/docs/)
- [ESLint](https://eslint.org/docs/latest/)
- [Simple Import Sort](https://github.com/lydell/eslint-plugin-simple-import-sort)
- [Husky](https://typicode.github.io/husky/)
- [lint-staged](https://github.com/lint-staged/lint-staged)
- [Node Test Runner](https://nodejs.org/api/test.html)
