import { Joi, schema } from 'express-validation';

export const editProfile: schema = {
  body: Joi.object({
    phone: Joi.string().required().messages({ 'any.required': 'Phone number is required' }),
    name: Joi.string().optional(),
    email: Joi.string().email().optional(),
  }),
};
