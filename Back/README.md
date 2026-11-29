# Resume
This project is a simple and practical API designed to modernize the service provided by a snack bar. The idea is to optimize product management, aiming to improve the experience for both those who place orders and those who serve them.

[Project link](https://github.com/andressafirmino/PEX-3)

#### Features.

- Creating a user profile.

- Search for a user.

- Adding a new product if you have an administrator profile.

- Search list of registered products.
 
# Technologies used
For this project, the following were used:

- Node (v22 or higher — *Note: Prisma 7 may have compatibility issues with Node 21*);
- Express;
- TypeScript;
- Prisma;
- PostgreSQL.

# How to run in development?
To run this project under development, you need to follow the steps below:

1. Have the [Git](https://git-scm.com/), [Node.js](https://nodejs.org/en/) and [NPM](https://www.npmjs.com/) tools installed on your machine to be able to work on the project; 
2. Clone this repository from GitHub to your machine: [https://github.com/andressafirmino/PEX-3](https://github.com/andressafirmino/PEX-3);
3. Enter the project folder on your machine, open the terminal and download the necessary dependencies with the command: `npm install`;
4. Create the .env file in the project root and configure the variables according to the .env.example file.
5. Apply the migrations using the command: `npm run dev:migration:run`;
6. Populate the Seed Database using the command: `npm run dev:seed` (creates the admin and the 12 products for the mocked menu). If `prisma db seed` fails with `ERR_REQUIRE_ESM`, use Node 22+ or simply run `npm run dev:seed` (which executes the seed directly);
7. To run the project in development, run the command `npm run dev`

## Product Images (Cloudinary)

The database only stores the **public image URL** in `imageUrl` (not the file bytes).

1. Create a free account at [Cloudinary](https://cloudinary.com) and copy Cloud Name, API Key and API Secret into `.env` / `.env.development`.
2. `POST /products` accepts `multipart/form-data` with field `image`; the backend uploads to Cloudinary and saves `secure_url`.
3. Seed / migrate:
   - `npm run dev:seed` — uploads `public/images/**` and inserts products with Cloudinary URLs
   - `npm run dev:migrate-images` — updates existing rows that still point to `localhost`

See [docs/imagens-produtos.md](./docs/imagens-produtos.md).


# How to run it in production?
To compile the code and start the application in a production environment:

1. Run the command: `npm run start`