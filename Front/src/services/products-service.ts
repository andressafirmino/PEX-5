import { api } from '../config';
import type { CreateProductPayload, MenuType, ProductRecord } from '../protocols';

async function getProducts(): Promise<MenuType> {
  const { data } = await api.get<MenuType>('/products');
  return data;
}

async function createProduct(payload: CreateProductPayload): Promise<ProductRecord> {
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append('price', String(payload.price));
  formData.append('description', payload.description);
  formData.append('type', payload.type);
  formData.append('image', payload.image);

  const { data } = await api.post<ProductRecord>('/products', formData);
  return data;
}

export const productsService = {
  getProducts,
  createProduct,
};
