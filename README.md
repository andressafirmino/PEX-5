# PEX 5 — Sistema de pedidos para lanchonete

Evolução da [PEX 4](https://github.com/andressafirmino/PEX-4). Solução full-stack com cardápio para o cliente, painel administrativo e API REST.

Repositório: [andressafirmino/PEX-5](https://github.com/andressafirmino/PEX-5)

---

## Arquitetura

| Pasta | Descrição |
| :--- | :--- |
| [`/Back`](./Back) | API REST (Node.js, Express, TypeScript, Prisma, PostgreSQL) |
| [`/Front`](./Front) | SPA (React, TypeScript, styled-components) |

Documentação detalhada:

- [Backend](./Back/README.md)
- [Frontend](./Front/README.md)
- [Imagens de produtos](./Back/docs/imagens-produtos.md)

---

## Funcionalidades

### Cliente
- Visualizar o cardápio (apenas produtos **visíveis**)
- Selecionar itens e ver o total atualizado
- Revisar o pedido em um modal e enviar via WhatsApp

### Administrador
- Login protegido
- **Cadastrar produto** (`/admin/cadastro`) com upload de imagem (Cloudinary)
- **Gerenciar cardápio** (`/admin/cardapio`): escolher o que o cliente vê (salvar em lote)
- No cardápio do cliente (`/`), o admin só visualiza (sem montar pedido)
- Link **Área admin** no header quando estiver logado

### Dados e mídia
- Imagens hospedadas no **Cloudinary** (o banco guarda só a URL em `imageUrl`)
- Campo `isVisible`: produto novo nasce **oculto**; a liberação é feita no painel admin
- Seed cria **1 produto por categoria**, sem imagem e oculto

---

## Tecnologias

| Frontend | Backend | Banco e ferramentas |
| :--- | :--- | :--- |
| React | Node.js (v22+) | PostgreSQL |
| TypeScript | Express | Prisma ORM |
| styled-components | TypeScript | Cloudinary, Git, NPM |

---

## Como rodar

### 1. Clonar

```bash
git clone https://github.com/andressafirmino/PEX-5.git
cd PEX-5
```

### 2. Backend

```bash
cd Back
npm install
# Crie .env e .env.development a partir de .env.example
# (PostgreSQL + JWT + Cloudinary)
npm run dev:migration:run
npm run dev:seed
npm run dev
```

API: [http://localhost:4000](http://localhost:4000)

### 3. Frontend

```bash
cd Front
npm install
# Opcional: ajuste VITE_API_URL em .env (padrão http://localhost:4000)
npm run dev
```

App: em geral [http://localhost:5173](http://localhost:5173)

### Credenciais do seed (admin)

- Usuário: `admin`
- Senha: `adminpassword`

---

## Rotas principais do front

| Rota | Quem | Função |
| :--- | :--- | :--- |
| `/` | Cliente (e admin em modo visualização) | Cardápio / pedido |
| `/login` | Admin | Autenticação |
| `/admin/cardapio` | Admin | Visibilidade dos produtos |
| `/admin/cadastro` | Admin | Novo produto + imagem |

---

## Fluxo de branches

- `main` — base estável
- `dev` — integração das features
- Features entram via PR para `dev` (ex.: Cloudinary, visibilidade)

---

## Próximos passos (fora do escopo atual)

- Edição de produto já cadastrado (dados e/ou imagem)
- Imagem opcional na criação, com regra de visibilidade ligada à presença da imagem
