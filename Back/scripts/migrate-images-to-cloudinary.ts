/**
 * Sobe as imagens locais de public/images para o Cloudinary
 * e atualiza imageUrl dos produtos que ainda apontam para localhost.
 *
 * Uso (na pasta Back):
 *   npx dotenv -e .env -- ts-node -r tsconfig-paths/register scripts/migrate-images-to-cloudinary.ts
 */
import path from 'path';
import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { cloudinaryService } from '../src/services/cloudinary-service';
import { ProductCategory } from '../src/protocols';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL não está definida no ambiente.');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter, log: [] });

function isLocalImageUrl(imageUrl: string | null): boolean {
  if (!imageUrl) return false;
  if (imageUrl.includes('res.cloudinary.com')) return false;
  return imageUrl.includes('localhost') || imageUrl.includes('/images/');
}

function resolveLocalPath(imageUrl: string): string | null {
  try {
    const parsed = new URL(imageUrl);
    // /images/snacks/file.png -> public/images/snacks/file.png
    const relative = parsed.pathname.replace(/^\/+/, '');
    return path.join(process.cwd(), 'public', ...relative.split('/'));
  } catch {
    return null;
  }
}

function extractType(imageUrl: string): ProductCategory | null {
  const match = imageUrl.match(/\/images\/(snacks|drinks|desserts)\//);
  return (match?.[1] as ProductCategory) ?? null;
}

async function main() {
  const products = await prisma.products.findMany({ orderBy: { id: 'asc' } });
  let updated = 0;

  for (const product of products) {
    if (!isLocalImageUrl(product.imageUrl)) {
      console.log(`Skip #${product.id} ${product.name} (já remoto ou sem URL)`);
      continue;
    }

    const type = extractType(product.imageUrl!) ?? (product.type as ProductCategory);
    const filePath = resolveLocalPath(product.imageUrl!);
    if (!filePath) {
      console.warn(`Skip #${product.id}: não foi possível resolver o arquivo.`);
      continue;
    }

    const imageUrl = await cloudinaryService.uploadProductImageFromPath(filePath, type);
    await prisma.products.update({
      where: { id: product.id },
      data: { imageUrl },
    });
    updated += 1;
    console.log(`OK #${product.id} ${product.name} -> ${imageUrl}`);
  }

  console.log(`Concluído. ${updated} produto(s) atualizado(s).`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
