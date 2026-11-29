import Joi from 'joi';
import { Products } from '@/protocols';

export const productSchema = Joi.object<Omit<Products, 'imageUrl'>>({
  name: Joi.string().trim().required(),
  price: Joi.number().precision(2).positive().required(),
  description: Joi.string().trim().required(),
  type: Joi.string().valid('snacks', 'drinks', 'desserts').required(),
});
