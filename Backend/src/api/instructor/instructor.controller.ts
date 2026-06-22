import { Request, Response, NextFunction } from 'express';
import { InstructorService } from '@common/instructor/instructor.service';

export class InstructorController {
    static async assignLesson(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { studentPhone, title, description } = req.body;
            const lesson = await InstructorService.assignLesson(studentPhone, title, description);
            res.sendJson({ lesson });
        } catch (error) {
            next(error);
        }
    }

}
