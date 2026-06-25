# Poções e Soluções

Aplicação web para gerenciar e exibir o catálogo de produtos da loja de poções mágicas Poções & Soluções.

## Tecnologias Utilizadas

*   **Frontend**: React, Vite, CSS Vanilla.
*   **Backend**: Node.js, Express, Sequelize, SQLite (em memória).

## Arquitetura do Backend

O backend segue o padrão MVC (Model-Controller-Route) de forma desacoplada do frontend:

*   **Database Config (`backend/db_config.js`)**: Inicializa a conexão com o banco de dados SQLite em memória utilizando o Sequelize.
*   **Models (`backend/models/potion.model.js`)**: Define o modelo de dados de uma poção com os atributos: id, nome, descricao, imagem e preco.
*   **Controllers (`backend/controllers/potion.controller.js`)**: Contém as regras de negócio e manipula as operações de busca, inserção e remoção de poções no banco de dados.
*   **Routes (`backend/routes/potion.routes.js`)**: Mapeia as rotas HTTP da API (/api/potions) para os métodos correspondentes no controller.
*   **Server (`backend/server.js`)**: Ponto de entrada que configura middlewares, registra as rotas e executa a sincronização do banco de dados com uma carga inicial de poções padrão.

## Como Executar o Projeto

Instale as dependências na pasta raiz `atv-2`:

```bash
npm install
```

### Executar o Servidor (Backend)

Inicia a API do servidor na porta 3001:

```bash
npm run server
```

### Executar o Cliente (Frontend)

Inicia o servidor de desenvolvimento do Vite:

```bash
npm run dev
```
