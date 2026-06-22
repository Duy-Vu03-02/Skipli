import { Joi, schema } from 'express-validation';

export const addStudent: schema = {
  body: Joi.object({
    name: Joi.string().min(2).required().messages({ 'any.required': 'Name is required' }),
    phone: Joi.string().min(8).required().messages({ 'any.required': 'Phone number is required' }),
    email: Joi.string().email().required().messages({ 'any.required': 'Email is required' }),
  }),
};

export const assignLesson: schema = {
  body: Joi.object({
    studentPhone: Joi.string().min(8).required().messages({ 'any.required': 'Student phone is required' }),
    title: Joi.string().min(2).required().messages({ 'any.required': 'Lesson title is required' }),
    description: Joi.string().min(2).required().messages({ 'any.required': 'Lesson description is required' }),
  }),
};

export const editStudent: schema = {
  body: Joi.object({
    name: Joi.string().min(2).optional(),
    email: Joi.string().email().optional(),
    phone: Joi.string().min(8).optional(),
  }),
};
