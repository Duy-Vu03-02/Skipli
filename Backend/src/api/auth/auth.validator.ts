import { Joi, schema } from 'express-validation';

export const createAccessCode: schema = {
    body: Joi.object({
        phone: Joi.string().required(),
    }),
};

export const validateAccessCode: schema = {
    body: Joi.object({
        phone: Joi.string().required(),
        accessCode: Joi.string().required(),
    }),
};

export const loginEmail: schema = {
    body: Joi.object({
        email: Joi.string().email().required(),
    }),
};

export const setupStudentAccount: schema = {
    body: Joi.object({
        token: Joi.string().required(),
        username: Joi.string().required(),
        password: Joi.string().required(),
    }),
};

export const loginPassword: schema = {
    body: Joi.object({
        usernameOrEmail: Joi.string().required(),
        password: Joi.string().required(),
    }),
};

export const validateEmailAccessCode: schema = {
    body: Joi.object({
        email: Joi.string().email().required(),
        accessCode: Joi.string().required(),
    }),
};
