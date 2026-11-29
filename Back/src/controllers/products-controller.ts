import { ProductCategory, Products } from '@/protocols';
import { cloudinaryService, productsService } from '@/services';
import { invalidDataError } from '@/errors';
import { Request, Response } from 'express';
import httpStatus from 'http-status';

async function getProducts(_req: Request, res: Response) {
  const products = await productsService.getProducts();
  return res.status(httpStatus.OK).send(products);
}

async function postProducts(req: Request, res: Response) {
  if (!req.file) {
    throw invalidDataError('A imagem do produto é obrigatória.');
  }

  const type = req.body.type as ProductCategory;
  const imageUrl = await cloudinaryService.uploadProductImageFromFile(req.file, type);

  const newProduct: Products = {
    name: String(req.body.name).trim(),
    description: String(req.body.description).trim(),
    price: Number(req.body.price),
    type,
    imageUrl,
  };

  const product = await productsService.postProduct(newProduct);
  return res.status(httpStatus.CREATED).send(product);
}

export const productsController = {
  getProducts,
  postProducts,
};
