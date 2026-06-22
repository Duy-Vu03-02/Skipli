import express, { Request, Response } from 'express';
import authRouter from './auth/auth.router';
import instructorRouter from './instructor/instructor.router';
import studentRouter from './student/student.router';
import userRouter from './user/user.router';

const router = express.Router();

router.get('/healthy', (req: Request, res: Response) => res.send('OK'));

router.use("/auth", authRouter);
router.use("/instructor", instructorRouter);
router.use("/student", studentRouter);
router.use("/user", userRouter);

export default router;
