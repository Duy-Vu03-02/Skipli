import crypto from 'crypto';
import { UserRepository, IUserModel } from '../../repositories/user.repository';
import { LessonRepository, ILessonModel } from '../../repositories/lesson.repository';
import { IUserRole } from '../user/user.interface';
import { AuthService } from '../auth/auth.service';

export class InstructorService {
    static async assignLesson(studentPhone: string, title: string, description: string): Promise<ILessonModel> {
        const student = await UserRepository.findByPhone(studentPhone);
        if (!student || student.role !== IUserRole.Student) {
            throw new Error(`Student with phone number ${studentPhone} does not exist.`);
        }

        return await LessonRepository.create({
            studentPhone,
            title,
            description,
            status: 'assigned',
        });
    }
}
