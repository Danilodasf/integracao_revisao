# API Express - Usuários e Produtos

Este é um projeto de exemplo em Express.js que demonstra uma API RESTful completa para gerenciamento de usuários e produtos, utilizando todos os métodos HTTP principais (GET, POST, PUT, PATCH, DELETE).

## Estrutura do Projeto

```
integracao-2025/
├── server.js          # Arquivo principal do servidor
├── routes/
│   ├── users.js       # Rotas para usuários
│   └── products.js    # Rotas para produtos
├── package.json
└── README.md
```

## Instalação e Execução

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor:
```bash
npm start
```

3. Para desenvolvimento com auto-reload:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## Endpoints da API

### Usuários (`/api/users`)

#### GET /api/users
Lista todos os usuários
```bash
curl http://localhost:3000/api/users
```

#### GET /api/users/:id
Busca um usuário específico
```bash
curl http://localhost:3000/api/users/1
```

#### POST /api/users
Cria um novo usuário
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana Silva",
    "email": "ana@email.com",
    "age": 28
  }'
```

#### PUT /api/users/:id
Atualiza um usuário completo
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Santos",
    "email": "joao.santos@email.com",
    "age": 31
  }'
```

#### PATCH /api/users/:id
Atualiza parcialmente um usuário
```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "age": 32
  }'
```

#### DELETE /api/users/:id
Remove um usuário
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

### Produtos (`/api/products`)

#### GET /api/products
Lista todos os produtos (com filtros opcionais)
```bash
# Todos os produtos
curl http://localhost:3000/api/products

# Filtrar por categoria
curl "http://localhost:3000/api/products?category=Eletrônicos"

# Filtrar por faixa de preço
curl "http://localhost:3000/api/products?minPrice=100&maxPrice=1000"
```

#### GET /api/products/:id
Busca um produto específico
```bash
curl http://localhost:3000/api/products/1
```

#### POST /api/products
Cria um novo produto
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Smartphone Samsung",
    "price": 1299.99,
    "category": "Eletrônicos",
    "stock": 20
  }'
```

#### PUT /api/products/:id
Atualiza um produto completo
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook Dell Inspiron",
    "price": 2799.99,
    "category": "Eletrônicos",
    "stock": 5
  }'
```

#### PATCH /api/products/:id
Atualiza parcialmente um produto
```bash
curl -X PATCH http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 2399.99,
    "stock": 12
  }'
```

#### DELETE /api/products/:id
Remove um produto
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Características do Projeto

### Estrutura Organizada
- **Separação por responsabilidades**: Rotas organizadas em arquivos separados
- **Uso do Express Router**: Modularização das rotas
- **Middleware personalizado**: Logging de requisições e tratamento de erros

### Funcionalidades Implementadas
- **CRUD completo** para usuários e produtos
- **Validações** de dados de entrada
- **Tratamento de erros** consistente
- **Respostas padronizadas** em JSON
- **Filtros** para listagem de produtos
- **Verificação de duplicatas** (email para usuários, nome para produtos)

### Métodos HTTP Utilizados
- **GET**: Listagem e busca de recursos
- **POST**: Criação de novos recursos
- **PUT**: Atualização completa de recursos
- **PATCH**: Atualização parcial de recursos
- **DELETE**: Remoção de recursos

### Dados de Exemplo
O projeto vem com dados pré-carregados para facilitar os testes:
- 3 usuários de exemplo
- 4 produtos de exemplo

## Testando a API

Você pode testar a API usando:
- **curl** (exemplos acima)
- **Postman**
- **Insomnia**
- **Thunder Client** (extensão do VS Code)

Acesse `http://localhost:3000` para ver a página inicial com informações sobre os endpoints disponíveis.