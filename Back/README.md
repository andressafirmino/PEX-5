# PEX 5 — Backend (API)

API REST da lanchonete: autenticação de admin, catálogo de produtos, upload de imagens (Cloudinary) e controle de visibilidade no cardápio.

Repositório: [andressafirmino/PEX-5](https://github.com/andressafirmino/PEX-5)

---

## Stack

- Node.js **v22+** (recomendado; Prisma 7 pode falhar em Node 21)
- Express + TypeScript
- Prisma ORM + PostgreSQL
- Cloudinary (imagens)
- JWT (admin)
- Multer (multipart no create de produto)

---

## Funcionalidades

- Login de administrador (`POST /users/sign-in` ou rota equivalente do router de users)
- Listagem pública de produtos **visíveis** (`GET /products`)
- Listagem admin com `id` e `isVisible` (`GET /products/admin`)
- Atualização em lote da visibilidade (`PATCH /products/visibility`)
- Criação de produto com imagem (`POST /products`, `multipart/form-data`)
  - Upload para Cloudinary
  - Produto nasce com `isVisible: false`
- Seed: admin + 1 produto por categoria (sem imagem, oculto)

Detalhes de imagens: [docs/imagens-produtos.md](./docs/imagens-produtos.md)

---

## Variáveis de ambiente

Copie `.env.example` para `.env` e `.env.development` (os scripts `dev:*` usam `.env.development`).

| Variável | Uso |
| :--- | :--- |
| `DATABASE_URL` | Conexão PostgreSQL |
| `JWT_SECRET` | Assinatura do token admin |
| `PORT` | Porta da API (padrão `4000`) |
| `CLOUDINARY_CLOUD_NAME` | Conta Cloudinary |
| `CLOUDINARY_API_KEY` | API Key |
| `CLOUDINARY_API_SECRET` | API Secret |

---

## Como rodar (desenvolvimento)

1. Instale Git, Node.js 22+ e PostgreSQL.
2. Na pasta `Back`:

```bash
npm install
```

3. Configure `.env` / `.env.development`.
4. Migrations e seed:

```bash
npm run dev:migration:run
npm run dev:seed
```

5. Suba a API:

```bash
npm run dev
```

Health check: [http://localhost:4000/health](http://localhost:4000/health)

### Seed admin

- Usuário: `admin`
- Senha: `adminpassword`

---

## Scripts úteis

| Script | Descrição |
| :--- | :--- |
| `npm run dev` | API com nodemon + ts-node |
| `npm run dev:migration:run` | Aplica migrations (`.env.development`) |
| `npm run dev:seed` | Recria catálogo seed (apaga produtos) |
| `npm run start` | Build + migrate deploy + sobe `dist` |

---

## Endpoints de produtos (resumo)

| Método | Rota | Auth | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/products` | — | Menu do cliente (só `isVisible: true`) |
| `GET` | `/products/admin` | Admin | Todos os produtos, por categoria, com flag |
| `PATCH` | `/products/visibility` | Admin | Body `{ "products": [{ "id", "isVisible" }] }` |
| `POST` | `/products` | Admin | `multipart`: `name`, `price`, `description`, `type`, `image` |

Categorias válidas de `type`: `snacks`, `drinks`, `desserts`.

---

## Modelo `Products` (campos relevantes)

- `name`, `price`, `description`, `type`
- `imageUrl` — URL pública (Cloudinary)
- `isVisible` — default `false` em novos registros

---

## Produção

```bash
npm run start
```

Isso compila TypeScript, aplica `prisma migrate deploy` e inicia o servidor.
