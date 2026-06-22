import { IUserRole } from '@common/user/user.interface';
import { Joi, schema } from 'express-validation';

export const editProfile: schema = {
    body: Joi.object({
        phone: Joi.string().required().messages({ 'any.required': 'Phone number is required' }),
        name: Joi.string().optional(),
        email: Joi.string().optional(),
    }),
};

export const addStudent: schema = {
    body: Joi.object({
        name: Joi.string().min(2).required(),
        phone: Joi.string().min(8).required(),
        email: Joi.string().required(),
        address: Joi.string().required().messages({ 'any.required': 'Address is required' }),
        role: Joi.string().valid(IUserRole.Student).required(),
    })

};

export const addInstructor: schema = {
    body: Joi.object({
        name: Joi.string().min(2).required().messages({ 'any.required': 'Name is required' }),
        phone: Joi.string().min(8).required().messages({ 'any.required': 'Phone number is required' }),
        email: Joi.string().required().messages({ 'any.required': 'Email is required' }),
        address: Joi.string().required().messages({ 'any.required': 'Address is required' }),
        role: Joi.string().valid(IUserRole.Intructor).required(),
    }),
};

export const editStudent: schema = {
    body: Joi.object({
        name: Joi.string().min(2).optional(),
        email: Joi.string().optional(),
        phone: Joi.string().min(8).optional(),
    }),
};
