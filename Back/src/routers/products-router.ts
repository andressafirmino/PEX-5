import { productsController } from '@/controllers';
import {
  authenticateToken,
  ensureAdmin,
  requireProductImage,
  uploadProductImage,
  validateBody,
} from '@/middlewares';
import { productSchema } from '@/schemas';
import { Router } from 'express';

const productsRouter = Router();

productsRouter
  .get('/', productsController.getProducts)
  .post(
    '/',
    authenticateToken,
    ensureAdmin,
    uploadProductImage,
    requireProductImage,
    validateBody(productSchema),
    productsController.postProducts,
  );

export { productsRouter };
