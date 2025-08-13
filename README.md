# CRUD Base – Projeto de Estudos

Este repositório é um projeto de estudos que reúne e integra diversas tecnologias modernas do ecossistema JavaScript/TypeScript, com o objetivo de praticar e consolidar conhecimentos em:

-   **Docker**
-   **React** (com Vite)
-   **Node.js**
-   **Express**
-   **Prisma ORM**
-   **TypeScript**
-   **PostgreSQL**
-   **TailwindCSS**

O projeto consiste em um CRUD de contatos, servindo como um grande compilado prático das ferramentas e conceitos mais recentes que venho estudando.

---

## 🏗️ Arquitetura Geral

-   **Backend:** API RESTful em Node.js + Express + TypeScript, com acesso ao banco via Prisma ORM.
-   **Banco de Dados:** PostgreSQL, containerizado com Docker.
-   **Frontend:** SPA em React + TypeScript, estilizada com TailwindCSS.
-   **Ambiente:** Toda a stack pode ser orquestrada via Docker Compose.

---

## 🐳 Como rodar o projeto

1. **Clone o repositório:**
    ```sh
    git clone <este-repo>
    cd crud-base
    ```
2. **Configure o arquivo `.env`** (exemplo já incluso para backend e banco)
3. **Suba o banco de dados com Docker Compose:**
    ```sh
    docker compose up -d
    ```
4. **Instale as dependências do backend e frontend:**
    ```sh
    cd backend && npm install
    cd ../frontend && npm install
    ```
5. **Rode as migrations do Prisma:**
    ```sh
    cd ../backend
    npx prisma migrate dev
    ```
6. **Inicie o backend:**
    ```sh
    npm run dev
    ```
7. **Inicie o frontend:**
    ```sh
    cd ../frontend
    npm run dev
    ```

---

## 🌐 Endpoints da API

| Método | Rota          | Descrição                     |
| ------ | ------------- | ----------------------------- |
| GET    | /contacts     | Lista todos os contatos       |
| GET    | /contacts/:id | Busca contato por ID          |
| POST   | /contacts     | Cria um novo contato          |
| PUT    | /contacts/:id | Atualiza um contato existente |
| DELETE | /contacts/:id | Remove um contato             |

-   Todos os endpoints aceitam e retornam JSON.
-   O modelo de contato inclui: `id`, `name`, `email`, `phone`, `createdAt`, `updatedAt`.

---

## 💻 Ideia do Frontend

-   SPA em React com TypeScript e TailwindCSS.
-   Tela principal exibe lista de contatos em cards.
-   Permite criar, editar, remover e buscar contatos.
-   Modal para cadastro/edição de contato.
-   Validação de dados no front e no back.
-   Máscara de telefone e feedback visual para ações.

---

## 🖼️ Imagens das Telas

Veja abaixo algumas telas do projeto em funcionamento:

-   **Tela principal (lista de contatos):**
    ![Lista de contatos](./prints_app/print1.png)

-   **Modal de cadastro/edição:**
    ![Modal de contato](./prints_app/print2.png)

---

## 🗺️ Fluxo principal (Mermaid)

```mermaid
flowchart TD
    A[Usuário acessa SPA] --> B[Visualiza lista de contatos]
    B --> C{Ação}
    C -->|Criar| D[Abre modal de cadastro]
    C -->|Editar| E[Abre modal de edição]
    C -->|Remover| F[Confirma remoção]
    C -->|Buscar| G[Filtra lista ou busca por ID]
    D --> H[Envia POST /contacts]
    E --> I[Envia PUT /contacts/:id]
    F --> J[Envia DELETE /contacts/:id]
    H & I & J --> K[Atualiza lista de contatos]
```

---

## 📚 Observações

-   O projeto é voltado para aprendizado e experimentação.
-   Algumas funcionalidades ainda estão em desenvolvimento/finalização:
    -   Filtro e busca avançada
    -   Paginação dos contatos
    -   Edição de contatos
-   O sistema está quase concluído, mas pode receber melhorias e ajustes.
-   Sinta-se à vontade para adaptar, melhorar e sugerir mudanças!

---

## 📦 Tecnologias utilizadas

-   Docker & Docker Compose
-   Node.js & Express
-   TypeScript
-   Prisma ORM
-   PostgreSQL
-   React
-   Vite
-   TailwindCSS

---

## Autor

Adriel – Projeto de estudos e prática fullstack.
