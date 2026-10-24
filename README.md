# Elysia with Bun runtime

## O que faz

CRUD de usuários (`id`, `name`, `email`, `createdAt`, `updatedAt`) em TypeScript, com
[Bun](https://bun.sh), [Elysia](https://elysiajs.com) e [Prisma](https://www.prisma.io) 7 sobre
PostgreSQL, na porta `3000`:

| Método | Rota          | Ação                                 |
| ------ | ------------- | ------------------------------------ |
| GET    | `/`           | `{"msg":"Hello Elysia"}`             |
| GET    | `/users`      | lista os usuários                    |
| GET    | `/users/:id`  | busca por id                         |
| POST   | `/users`      | cria (`{"name", "email"}`, e-mail validado) |
| PUT    | `/users/:id`  | atualiza um ou os dois campos        |
| DELETE | `/users/:id`  | remove                               |

O código segue a divisão controller / service / schema em `src/user/`, e o banco sobe com o
`docker-compose.yaml`.

## Por que existe

Foi um estudo da stack: conhecer o Elysia e o Prisma montando um CRUD simples sobre o Bun.

## Instalação

Pré-requisitos: Bun 1.3+ e Podman + podman-compose (ou Docker Compose).

```bash
git clone https://github.com/rillmind/elysia-prisma-crud.git
cd elysia-prisma-crud
bun install
podman-compose up -d                     # PostgreSQL 17 em localhost:5432
bun --bun run prisma migrate deploy      # cria a tabela User
bun --bun run prisma generate            # gera o cliente em src/generated/prisma
bun run dev
```

O `.env` versionado já aponta para o banco do compose
(`postgresql://postgres:postgres@localhost:5432/elysia_db`). Sem o `prisma generate`, a API não
sobe, porque `src/generated/prisma` está no `.gitignore`.

## Como testar

Não há testes automatizados (`bun run test` só imprime "no test specified"). Com a API rodando:

```bash
curl -X POST localhost:3000/users -H 'content-type: application/json' \
  -d '{"name":"Raul","email":"raul@exemplo.com"}'        # usuário criado, id 1
curl localhost:3000/users                                # lista com o usuário
curl -X PUT localhost:3000/users/1 -H 'content-type: application/json' -d '{"name":"Raul H"}'
curl localhost:3000/users/1                              # nome atualizado
curl -X DELETE localhost:3000/users/1                    # devolve o usuário removido
curl -i localhost:3000/users/1                           # 500 "User not found"
```

Um e-mail inválido no `POST` devolve 422. Buscar um id inexistente devolve 500, e não 404, porque
a rota lança um `Error` genérico.


## Getting Started
To get started with this template, simply paste this command into your terminal:
```bash
bun create elysia ./elysia-example
```

## Development
To start the development server run:
```bash
bun run dev
```

Open http://localhost:3000/ with your browser to see the result.
