# API Connect

## Objetivo

API REST para gerenciamento de usuários, permitindo cadastrar, listar, buscar, atualizar e excluir usuários.

## Tecnologias

Node.js
Express
Nodemon
JSON

## Como executar

1. Instale as dependências:
npm install

2. Inicie o servidor:
npm run dev


3. A API estará disponível em:
http://localhost:3000

## Endpoints

| Método | Rota         | Descrição                |
| GET    | `/users`     | Lista todos os usuários  |
| GET    | `/users/:id` | Busca um usuário por ID  |
| POST   | `/users`     | Cadastra um novo usuário |
| PUT    | `/users/:id` | Atualiza um usuário      |
| DELETE | `/users/:id` | Remove um usuário        |

## Exemplo de cadastro
{
  "name": "Pedro",
  "email": "pedro@email.com"
}
```

## Respostas

A API utiliza códigos HTTP para indicar o resultado das operações:

200 - Operação realizada com sucesso.
201 - Usuário criado com sucesso.
204 - Usuário removido com sucesso.
400 - Dados inválidos ou obrigatórios não informados.
404 - Usuário não encontrado.
