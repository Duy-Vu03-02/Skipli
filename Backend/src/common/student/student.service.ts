import { UserRepository, IUserModel } from '../../repositories/user.repository';
import { LessonRepository, ILessonModel } from '../../repositories/lesson.repository';

export class StudentService {
    
    static async getMyLessons(phone: string): Promise<ILessonModel[]> {
        return await LessonRepository.findByStudentPhone(phone);
    }

    
    static async markLessonDone(phone: string, lessonId: string): Promise<boolean> {
        
        const lessons = await LessonRepository.findByStudentPhone(phone);
        const hasLesson = lessons.some(lesson => lesson.id === lessonId);
        if (!hasLesson) {
            throw new Error(`Lesson with ID ${lessonId} does not belong to student with phone ${phone}`);
        }

        return await LessonRepository.updateStatus(lessonId, 'completed');
    }

    
    static async editProfile(phone: string, data: { name?: string; email?: string }): Promise<boolean> {
        const student = await UserRepository.findByPhone(phone);
        if (!student) {
            throw new Error(`Student with phone number ${phone} not found`);
        }

        
        if (data.email && data.email !== student.email) {
            const taken = await UserRepository.findByEmail(data.email);
            if (taken) {
                throw new Error(`Email ${data.email} is already taken`);
            }
        }

        return await UserRepository.update(phone, data);
    }
}
