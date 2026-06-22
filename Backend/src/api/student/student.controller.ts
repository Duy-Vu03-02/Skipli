import { Request, Response, NextFunction } from 'express';
import { StudentService } from '@common/student/student.service';

export class StudentController {
    static async getMyLessons(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const phone = req.query.phone as string;
            if (!phone) {
                res.status(400).json({ error_code: 1, message: 'Phone parameter is required' });
                return;
            }
            const lessons = await StudentService.getMyLessons(phone);
            res.sendJson({ lessons });
        } catch (error) {
            next(error);
        }
    }

    static async markLessonDone(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone, lessonId } = req.body;
            if (!phone || !lessonId) {
                res.status(400).json({ error_code: 1, message: 'Phone and lessonId are required' });
                return;
            }
            const success = await StudentService.markLessonDone(phone, lessonId);
            res.sendJson({ success });
        } catch (error) {
            next(error);
        }
    }
}
