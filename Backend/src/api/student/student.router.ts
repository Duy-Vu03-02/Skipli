import express from 'express';
import { StudentController } from './student.controller';

const router = express.Router();

router.get('/myLessons', StudentController.getMyLessons);
router.post('/markLessonDone', StudentController.markLessonDone);

export default router;
