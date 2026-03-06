# Orders API

API REST desenvolvida em **Node.js** utilizando **Express** e **PostgreSQL** para gerenciamento de pedidos.

Este projeto foi desenvolvido como parte de um **teste técnico** da empresa **Jitterbit**, com o objetivo de criar uma API capaz de realizar operações CRUD em pedidos, incluindo a transformação de dados recebidos antes de serem armazenados no banco de dados.

---

# Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* pg (node-postgres)
* JavaScript

---

# Estrutura do projeto

```
src
 ├ controllers
 │   └ orderController.js
 ├ services
 │   └ orderService.js
 ├ repositories
 │   └ orderRepository.js
 ├ routes
 │   └ orderRoutes.js
 └ db
     └ connection.js

app.js
```

Arquitetura baseada em separação de responsabilidades:

* **Controller** → recebe requisições HTTP
* **Service** → contém regras de negócio
* **Repository** → acesso ao banco de dados
* **DB** → conexão com PostgreSQL

---


# Configuração do banco

Configure a conexão com PostgreSQL em:

```
src/db/connection.js
```

Exemplo:

```javascript
const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "orders_api",
  password: "sua_senha",
  port: 5432,
});

module.exports = pool;
```

---

# Estrutura do banco de dados

### Tabela orders

| coluna        | tipo      |
| ------------- | --------- |
| order_id      | varchar   |
| value         | numeric   |
| creation_date | timestamp |

### Tabela items

| coluna     | tipo    |
| ---------- | ------- |
| order_id   | varchar |
| product_id | integer |
| quantity   | integer |
| price      | numeric |

---

# Executar a aplicação

Inicie o servidor:

```
node app.js
```

Servidor rodará em:

```
http://localhost:3000
```

---

# Endpoints da API

## Criar pedido

POST `/order`

Exemplo de body:

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

---

## Buscar pedido por ID

GET `/order/:id`

Exemplo:

```
GET /order/v10089015vdb
```

---

## Listar pedidos

GET `/order/list`

---

## Atualizar pedido

PUT `/order/:id`

---

## Deletar pedido

DELETE `/order/:id`

---

# Transformação de dados (mapping)

Os dados recebidos pela API são transformados antes de serem salvos.

Entrada da API:

```
numeroPedido
valorTotal
dataCriacao
items
```

Estrutura salva no banco:

```
orderId
value
creationDate
items
```

Itens:

```
idItem → productId
quantidadeItem → quantity
valorItem → price
```

---

# Autor

Desenvolvido por **Enzo Yukio Chinen**.
