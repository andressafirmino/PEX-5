# PEX 5 — Restaurant Order Management System

Base do projeto a partir da [PEX 4](https://github.com/andressafirmino/PEX-4). Este repositório inicia a PEX 5 com o mesmo ecossistema full-stack (cliente, painel administrativo e API REST).

---

## Project Architecture

The repository is divided into two main applications:

* **[`/Back`](./Back):** The backend infrastructure. A REST API built with Node.js, Express, TypeScript, and Prisma ORM, with a PostgreSQL database.

* **[`/Front`](./Front):** The frontend application. A responsive SPA built with React, TypeScript, and Styled-components, providing an intuitive flow for both customers and administrators.

---

## Main Features

### Customer Experience (Frontend)
* **Dynamic Menu Selection:** Browse and select multiple items from the catalog.
* **Real-Time Total Calculation:** Instant updates of the order value using React state management.
* **Interactive Checkout Summary:** Modal window to review items before finalizing the purchase.
* **WhatsApp Integration:** Automatic redirection to the store's chat with a pre-formatted order message.

### Administrative Management (Full-Stack)
* **Secure Authentication:** Dedicated login screen that restricts access to verified administrators.
* **Product Ingestion and Management:** Graphical interface for administrators to easily add new snacks, drinks, or desserts to the database.
* **Database Population:** Automated script to generate a ready-to-use menu with 12 dummy products and an administrator account.
* **Cloudinary Image Hosting:** Product images are uploaded to Cloudinary; the database stores only the public URL.

---

## Technologies

| Frontend | Backend | Database and Tools |
| :--- | :--- | :--- |
| ReactJS | Node.js (v21+) | PostgreSQL |
| TypeScript | Express | Prisma ORM |
| styled-components | TypeScript | Git and NPM |

---

## Quick Start Guide

### 1. Clone

```
git clone https://github.com/andressafirmino/PEX-5.git
cd PEX-5
```

### 2. Set up the Backend

```
cd Back
npm install
# Configure your .env file based on .env.example
npm run dev:migration:run
npm run dev:seed
npm run dev
```

The API will be live at http://localhost:4000

### 3. Set up the Frontend

```
cd Front
npm install
npm run dev
```

The web app will be live at your local network port (usually http://localhost:5173)

---

## Detailed Documentation

* [Backend Documentation & Setup Guide](./Back/README.md)
* [Frontend Documentation & Setup Guide](./Front/README.md)
