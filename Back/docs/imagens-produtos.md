# Imagens de produtos

## O que o banco armazena

Na tabela `products`, o campo `imageUrl` guarda **apenas a URL pública** da imagem (texto), por exemplo:

```
https://res.cloudinary.com/<cloud_name>/image/upload/v123/pex5/products/snacks/hamburguer.png
```

O PostgreSQL **não** guarda o arquivo JPG/PNG.

## Abordagem atual (Cloudinary)

1. O admin envia o arquivo no `POST /products` (`multipart/form-data`, campo `image`).
2. O backend faz upload no Cloudinary (pasta `pex5/products/{tipo}`).
3. A URL segura (`secure_url`) é salva em `imageUrl`.
4. O cardápio usa essa URL no `<img src>`.

### Variáveis de ambiente

```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Migrar imagens locais já cadastradas

Se o banco ainda tiver URLs `http://localhost:4000/images/...`:

```bash
cd Back
npm run dev:migrate-images
```

### Popular o cardápio (seed)

O seed sobe cada arquivo de `public/images` para o Cloudinary e grava as URLs:

```bash
cd Back
npm run dev:seed
```

## Cadastrar produto novo com imagem

Via painel admin (recomendado) ou:

```http
POST /products
Authorization: Bearer <token-admin>
Content-Type: multipart/form-data

name: Novo lanche
description: ...
price: 6.5
type: snacks
image: <arquivo>
```

## O que evitar

- **BYTEA / base64 no PostgreSQL** — deixa o banco pesado e lento.
- Depender só de `localhost` para URLs em produção.
