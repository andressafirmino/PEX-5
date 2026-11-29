import bcrypt from 'bcrypt';
import path from 'path';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';
import { seedProducts as productsSeedData } from './data/products';
import { cloudinaryService } from '../src/services/cloudinary-service';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL não está definida no ambiente.');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: [],
});

async function seedAdmin() {
  const hashedPassword = await bcrypt.hash('adminpassword', 10);

  const admin = await prisma.users.upsert({
    where: { user: 'admin' },
    update: {},
    create: {
      user: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('Admin:', admin.user);
}

async function seedProductCatalog() {
  await prisma.products.deleteMany();

  const productsData = [];

  for (const product of productsSeedData) {
    const filePath = path.join(
      process.cwd(),
      'public',
      'images',
      product.type,
      product.imageFile,
    );

    const imageUrl = await cloudinaryService.uploadProductImageFromPath(
      filePath,
      product.type,
    );

    productsData.push({
      name: product.name,
      price: product.price,
      description: product.description,
      type: product.type,
      imageUrl,
    });

    console.log(`Upload: ${product.name} -> ${imageUrl}`);
  }

  const products = await prisma.products.createMany({
    data: productsData,
  });

  console.log(`${products.count} produtos criados.`);
}

async function main() {
  await seedAdmin();
  await seedProductCatalog();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
