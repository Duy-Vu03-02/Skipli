import express from 'express';
import { AuthController } from './auth.controller';
import {
  createAccessCode,
  validateAccessCode,
  loginEmail,
  validateEmailAccessCode,
  setupStudentAccount,
  loginPassword,
} from './auth.validator';
import { validate } from 'express-validation';

const router = express.Router();

router.post('/createAccessCode', validate(createAccessCode, { context: true }), AuthController.createAccessCode);
router.post('/validateAccessCode', validate(validateAccessCode, { context: true }), AuthController.validateAccessCode);
router.post('/loginEmail', validate(loginEmail, { context: true }), AuthController.loginEmail);
router.post('/validateEmailAccessCode', validate(validateEmailAccessCode, { context: true }), AuthController.validateEmailAccessCode);
router.post('/setupStudentAccount', validate(setupStudentAccount, { context: true }), AuthController.setupStudentAccount);
router.post('/loginPassword', validate(loginPassword, { context: true }), AuthController.loginPassword);

export default router;
