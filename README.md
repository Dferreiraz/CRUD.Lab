# 🚀 CRUD Lab

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat-square&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](./LICENSE)

> **Monorepo de Laboratórios Independentes** voltado à prática deliberada de Back-End: cada API é um experimento isolado, com domínio próprio e conceitos progressivos.

---

## 📄 Descrição

O **CRUD Lab** é um monorepo de laboratórios independentes criado para praticar, de forma deliberada e incremental, a construção de APIs REST.

Cada módulo representa um experimento isolado: um domínio de problema diferente, com seu próprio `package.json`, rotas e documentação. A proposta é consolidar fundamentos antes de adicionar novas camadas de complexidade — de CRUDs em memória até persistência real em banco de dados, validações de tipos, regras de negócio e atualização parcial.

O repositório está organizado por linguagem/ecossistema, permitindo que o laboratório cresça em múltiplas stacks sem misturar dependências ou configurações:

* 🟨 **`crud-js`** — JavaScript (Node.js + Express), laboratório atual.
* 🐍 **`crud-py`** — Python (FastAPI ou Flask), em planejamento.
* 🔷 **`crud-ts`** — TypeScript (Node.js + Express), em planejamento.

### APIs disponíveis em `crud-js`

| API | Domínio | Destaque |
| --- | --- | --- |
| 📚 [`book-api`](./crud-js/book-api) | Livros | CRUD com armazenamento em memória |
| 📝 [`tasks-api`](./crud-js/tasks-api) | Tarefas | Validações, enums e atualização parcial |
| 🛍️ [`products-api`](./crud-js/products-api) | Produtos | Validação de tipos e regras de negócio |
| 🛒 [`shop-api`](./crud-js/shop-api) | Produtos | Persistência real com SQLite |

---

## 📁 Estrutura do Projeto

```text
CRUD.Lab/
│
├── assets/                          # Capturas de tela do gateway
│   ├── gateway-demo-dark.png.png
│   └── gateway-demo-light.png.png
│
├── crud-js/                         # Laboratórios em JavaScript (Node.js + Express)
│   ├── server.js                    # API Gateway unificado (único ponto de entrada)
│   ├── package.json                 # Dependências e scripts do gateway
│   ├── package-lock.json
│   │
│   ├── book-api/                    # CRUD de livros (memória)
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── middlewares/
│   │   │   ├── routes/
│   │   │   └── app.js               # Exporta o app (sem app.listen)
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── README.md
│   │
│   ├── tasks-api/                   # CRUD de tarefas (memória + validações)
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── middlewares/
│   │   │   ├── routes/
│   │   │   └── app.js
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── README.md
│   │
│   ├── products-api/                # CRUD de produtos (regras de negócio)
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── middlewares/
│   │   │   ├── routes/
│   │   │   └── app.js
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── README.md
│   │
│   └── shop-api/                    # CRUD de produtos com SQLite
│       ├── src/
│       │   ├── controllers/
│       │   ├── database/
│       │   │   ├── db.js
│       │   │   └── products.db       # Gerado pelo seed (não versionar)
│       │   ├── middlewares/
│       │   ├── routes/
│       │   └── app.js
│       ├── package.json
│       ├── package-lock.json
│       └── README.md
│
├── crud-py/                         # Reservado para Python (FastAPI ou Flask)
│   └── .gitkeep
│
├── crud-ts/                         # Reservado para TypeScript
│   └── .gitkeep
│
├── .gitignore
├── LICENSE
└── README.MD
```

> `node_modules/`, arquivos `*.log` e bancos `*.db` são gerados localmente e ignorados pelo Git.

> Cada API é um módulo autônomo: possui suas próprias dependências, rotas e documentação. A estrutura interna pode variar conforme os conceitos trabalhados em cada etapa.

---

## 🌐 Arquitetura Unificada (API Gateway)

Embora os módulos sejam desenvolvidos de forma isolada, eles são orquestrados por um servidor raiz (`crud-js/server.js`) que simula um ambiente de produção real: um único processo, uma única porta e um ponto de entrada centralizado.

Cada módulo exporta apenas a instância do Express (`module.exports = app`), sem chamar `app.listen()`. O gateway importa os quatro módulos, aplica middlewares globais (`cors` e `express.json()`) e os monta sob prefixos únicos:

| Prefixo | Módulo | Arquivo exportado |
| --- | --- | --- |
| `/api/books` | book-api | `book-api/src/app.js` |
| `/api/tasks` | tasks-api | `tasks-api/src/app.js` |
| `/api/products` | products-api | `products-api/src/app.js` |
| `/api/shop` | shop-api | `shop-api/src/app.js` |

Vantagens dessa abordagem:

* Uma única porta (`3000`), eliminando conflitos entre módulos;
* Middlewares globais aplicados de forma consistente;
* Módulos permanecem independentes e testáveis;
* Estrutura próxima de um monolito modular de produção.

### 📸 Demonstração do Gateway em Ação

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/gateway-demo-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/gateway-demo-light.png">
  <img alt="CRUD Lab API Gateway - GET / e GET /api/shop respondendo 200 OK"
       src="./assets/gateway-demo-light.png" width="100%">
</picture>

O gateway unifica os 4 módulos sob uma única porta (3000). Acima: índice de rotas (`GET /`) e persistência real em SQLite (`GET /api/shop`).

---

## 🗺️ Roadmap de Evolução

- [x] JavaScript (Node.js + Express): Fundamentos, validação e persistência em SQLite.
- [ ] TypeScript (Node.js + Express): Tipagem estrita, interfaces e arquitetura escalável.
- [ ] Python (FastAPI ou Flask): Foco em performance, rotas assíncronas e novos domínios de problema.
- [ ] Docker: Containerização de uma das APIs para padronização de ambiente.

---

## 🚀 Como Executar

### Pré-requisitos

* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) **v20 ou superior**
* `npm`
* Editor de código (ex.: **VS Code**)
* Cliente HTTP para testes (ex.: **Postman** ou **Insomnia**)

### 1. Clone o repositório

```bash
git clone https://github.com/Dferreiraz/crud-lab.git
cd crud-lab
```

### 2. Entre na pasta do laboratório JavaScript

```bash
cd crud-js
```

### 3. Instale as dependências do gateway

```bash
npm install
```

> As dependências são resolvidas a partir de `crud-js/node_modules` e ficam disponíveis para todos os módulos.

### 4. Inicie o servidor unificado

```bash
npm start
```

ou:

```bash
node server.js
```

O gateway ficará disponível em:

```text
http://localhost:3000
```

### 5. Teste os endpoints

Cada módulo possui um prefixo próprio:

```text
GET    http://localhost:3000/api/books
GET    http://localhost:3000/api/tasks
GET    http://localhost:3000/api/products
GET    http://localhost:3000/api/shop
```

O índice de módulos também está disponível em `http://localhost:3000/`.

### ⚠️ Porta única

Com o gateway, apenas um processo escuta na porta `3000`. Para usar outra porta:

```bash
PORT=3001 npm start
```

> No PowerShell: `$env:PORT=3001; npm start`.

---

## 🛠️ Tecnologias

**Runtime e Framework**

* **Node.js** — runtime JavaScript do Back-End.
* **Express.js** — framework para as APIs REST.
* **JavaScript (ES6+)**.

**Banco de dados**

* **SQLite** — banco relacional embutido.
* **better-sqlite3** — driver de integração entre Node.js e SQLite.

**Ferramentas**

* **Postman** / **Insomnia** — testes de endpoints.
* **Git** e **GitHub** — versionamento e hospedagem.
* **VS Code** — editor.

**Conceitos praticados**

REST, CRUD, métodos e status codes HTTP, rounting, controllers, middlewares, `req.params`, `req.body`, `req.query`, validação de dados e tipos, regras de negócio, tratamento de erros, separação de responsabilidades, atualização parcial, SQLite, queries parametrizadas, prevenção de SQL Injection, conversão de tipos e seed de dados.

---

## 🤝 Como Contribuir

Este é um repositório pessoal de estudos, mas sugestões e melhorias são bem-vindas.

1. Faça um fork do projeto.
2. Crie uma branch:

```bash
git checkout -b minha-feature
```

3. Faça suas alterações.
4. Crie um commit no padrão **Conventional Commits**:

```bash
git commit -m "feat: add new feature"
```

5. Envie a branch:

```bash
git push origin minha-feature
```

6. Abra um **Pull Request**.

---

## 🦸 Autor

<a href="https://www.linkedin.com/in/davirobertoferreira/">Davi Ferreira</a>

[![Gmail Badge](https://img.shields.io/badge/-davi2580vege@gmail.com-c14438?style=flat-square&logo=Gmail&logoColor=white&link=mailto:davi2580vege@gmail.com)](mailto:davi2580@gmail.com)

---

Feito com dedicação por Davi Ferreira 👋🏽 [Entre em contato!](https://www.linkedin.com/in/davirobertoferreira/)
