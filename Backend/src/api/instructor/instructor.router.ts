import express from 'express';
import { InstructorController } from './instructor.controller';
import { assignLesson } from './instructor.validator';
import { validate } from 'express-validation';

const router = express.Router();

router.post('/assignLesson', validate(assignLesson, { context: true }), InstructorController.assignLesson);

export default router;
