# PEX 5 — Frontend

SPA da lanchonete: cardápio do cliente (pedido via WhatsApp) e área administrativa (login, cadastro de produtos e controle de visibilidade).

Repositório: [andressafirmino/PEX-5](https://github.com/andressafirmino/PEX-5)

---

## Stack

- React + TypeScript
- Vite
- styled-components
- React Router
- Axios

Node recomendado: alinhado ao backend (**v22+**).

---

## Funcionalidades

### Cliente (`/`)
- Lista produtos **visíveis** vindos da API
- Seleção de itens, total e modal de checkout
- Confirmação redireciona para WhatsApp com a mensagem do pedido

### Admin
- `/login` — autenticação
- `/admin/cardapio` — marcar o que aparece no cardápio do cliente (salvar em lote)
- `/admin/cadastro` — criar produto com upload de imagem
- Header: link **Área admin** somente se `role === admin`
- Em `/`, admin **não** monta pedido (só visualiza o cardápio do cliente)

---

## Variáveis de ambiente

Arquivo `.env` (veja `.env.example`):

| Variável | Uso |
| :--- | :--- |
| `VITE_API_URL` | Base da API (padrão `http://localhost:4000`) |

---

## Como rodar (desenvolvimento)

1. Suba o backend antes (veja [Back/README.md](../Back/README.md)).
2. Na pasta `Front`:

```bash
npm install
npm run dev
```

Em geral a app fica em [http://localhost:5173](http://localhost:5173).

### Login admin (seed do backend)

- Usuário: `admin`
- Senha: `adminpassword`

---

## Rotas

| Rota | Acesso | Descrição |
| :--- | :--- | :--- |
| `/` | Público | Cardápio / pedido (admin: só leitura) |
| `/login` | Público | Login admin |
| `/admin` | Admin | Redireciona para `/admin/cardapio` |
| `/admin/cardapio` | Admin | Visibilidade dos produtos |
| `/admin/cadastro` | Admin | Cadastro de produto + imagem |

Rotas `/admin/*` usam `ProtectedRoute` (precisa estar autenticado como admin).

---

## Scripts

| Script | Descrição |
| :--- | :--- |
| `npm run dev` | Servidor de desenvolvimento Vite |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run lint` | ESLint |

---

## Integração com a API

O front consome, entre outros:

- `GET /products` — menu do cliente
- `GET /products/admin` — menu admin (com `isVisible`)
- `PATCH /products/visibility` — salvar visibilidade
- `POST /products` — criar produto (`FormData` + arquivo `image`)
- Rotas de autenticação em `/users` (login)

Categorias e labels de UI ficam centralizados em `src/protocols.ts` (`PRODUCT_CATEGORY_LABELS` / `PRODUCT_CATEGORY_OPTIONS`).
