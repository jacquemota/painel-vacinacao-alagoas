# 💉 API de Pontos de Vacinação do Estado de Alagoas

Esta é uma API RESTful desenvolvida em **Node.js** e **TypeScript** utilizando o framework **Express** e o ORM **TypeORM** para acesso a dados em **PostgreSQL**. O objetivo é fornecer informações sobre cidades e pontos de vacinação no estado de Alagoas (AL).

A arquitetura segue o padrão de **Camadas (Controller, Service, Repository, Entity, DTO)** para garantir a separação de responsabilidades e facilitar a manutenção.

## ⚙️ Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **Node.js** | Ambiente de execução JavaScript. |
| **TypeScript** | Linguagem que adiciona tipagem estática ao JavaScript. |
| **Express** | Framework web minimalista e flexível para Node.js. |
| **PostgreSQL** | Sistema de gerenciamento de banco de dados relacional. |
| **TypeORM** | ORM (Object-Relational Mapper) para interagir com o banco de dados. |
| **tsoa** | Ferramenta para gerar rotas e documentação Swagger a partir dos Controllers. |
| **Jest** | Framework de testes unitários. |

## 🚀 Como Rodar o Projeto (Windows/VSCode)

### 1. Pré-requisitos

Certifique-se de ter instalado em sua máquina:

1.  **Node.js** (versão 18+ recomendada)
2.  **PostgreSQL** (e um cliente como o pgAdmin ou DBeaver)
3.  **VSCode** (com extensões para TypeScript e Node.js)

### 2. Configuração do Banco de Dados

Você precisa ter uma instância do PostgreSQL rodando.

1.  Crie um novo banco de dados. O nome padrão esperado pela aplicação é `alagoas_vacina`.
2.  Crie um usuário e senha para o banco de dados, ou utilize um usuário existente (ex: `postgres`).

### 3. Instalação das Dependências

Navegue até a pasta raiz do projeto no terminal e execute:

```bash
npm install
```

### 4. Variáveis de Ambiente (`.env`)

Crie um arquivo chamado `.env` na raiz do projeto e preencha com as suas credenciais do PostgreSQL.

```env
# Variáveis de Configuração do Servidor
PORT=3000

# Variáveis de Configuração do Banco de Dados PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres # Seu usuário do PostgreSQL
DB_PASSWORD=postgres # Sua senha do PostgreSQL
DB_DATABASE=alagoas_vacina # Nome do banco de dados criado
```

### 5. Execução das Migrations

As migrations criam as tabelas `cities` e `vaccination_points` no seu banco de dados.

```bash
npm run migration:run
```

### 6. Execução do Seed (Dados Iniciais)

O script de seed popula as tabelas com 10 cidades e 30 pontos de vacinação de exemplo.

```bash
npm run seed
```

### 7. Iniciar a API

Para iniciar o servidor em modo de desenvolvimento (com *hot-reload*):

```bash
npm run dev
```

A API estará rodando em `http://localhost:3000`.

## 🗺️ Rotas da API

A documentação completa da API (Swagger UI) estará disponível em:

👉 **`http://localhost:3000/docs`**

As rotas principais são:

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/v1/cities` | Lista todas as cidades de Alagoas. |
| `GET` | `/v1/cities/:id` | Retorna os detalhes de uma cidade específica. |
| `GET` | `/v1/vaccination-points/:cityId` | Lista todos os pontos de vacinação de uma cidade. |

## 📐 Arquitetura

O projeto segue uma arquitetura em camadas bem definida:

1.  **Controller:** Recebe as requisições HTTP, valida parâmetros e chama o Service. Responsável pela comunicação com o cliente.
2.  **Service:** Contém a lógica de negócio principal. Orquestra as operações e chama os Repositories.
3.  **Repository:** Abstrai a camada de acesso a dados (TypeORM). Responsável por interagir diretamente com o banco de dados.
4.  **Entity:** Representa as tabelas do banco de dados (`City`, `VaccinationPoint`).
5.  **DTOs (Data Transfer Objects):** Objetos simples usados para tipar a entrada e saída de dados, garantindo a integridade e documentação.
6.  **Middleware de Erros:** Captura e padroniza as respostas de erro (ex: 404 Not Found, 500 Internal Server Error).

## ✅ Testes

Para rodar os testes unitários (Jest) dos Services:

```bash
npm run test
```
