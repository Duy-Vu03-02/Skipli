import crypto from 'crypto';
import { UserRepository, IUserModel } from '../../repositories/user.repository';
import { LessonRepository, ILessonModel } from '../../repositories/lesson.repository';
import { IUserRole, IAddUser } from './user.interface';
import { AuthService } from '../auth/auth.service';

export class UserService {
    static async addUser(payload: IAddUser): Promise<IUserModel> {
        const { name, phone, email, role, address } = payload;
        const existingPhone = await UserRepository.findByPhone(phone);
        if (existingPhone) {
            throw new Error(`A user already exists with phone number ${phone}`);
        }

        const existingEmail = await UserRepository.findByEmail(email);
        if (existingEmail) {
            throw new Error(`A user already exists with email ${email}`);
        }

        const setupToken = crypto.randomBytes(32).toString('hex');

        const student = await UserRepository.create({
            name,
            phone,
            email,
            role: role,
            setupToken,
            address
        });

        const setupLink = `http://localhost:5173/#/setup?token=${setupToken}&email=${encodeURIComponent(email)}`;
        const emailSubject = 'Welcome! Set up your Classroom Account';
        const emailHtml = `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6;">
                <h2 style="color: #4f46e5;">Welcome to the Classroom Management System</h2>
                <p>Hello <strong>${name}</strong>,</p>
                <p>An instructor has added you to the Classroom Management App as a Student.</p>
                <p>Please click the button below to set up your account credentials (username and password):</p>
                <div style="margin: 25px 0;">
                    <a href="${setupLink}" target="_blank" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                        Set Up My Account
                    </a>
                </div>
                <p>Or copy and paste this link into your browser:</p>
                <p style="background-color: #f3f4f6; padding: 10px; border-radius: 4px; word-break: break-all;">
                    ${setupLink}
                </p>
                <p>Best regards,<br/>Classroom Admin Team</p>
            </div>
        `;

        await AuthService.sendEmail(email, emailSubject, emailHtml);

        return student;
    }

    static async listUsers(): Promise<Array<IUserModel & { lessons: ILessonModel[] }>> {
        const allUsers = await UserRepository.listAll();
        const users = allUsers.filter(u => u.role === IUserRole.Student);

        const studentDetailsList = [];
        for (const student of users) {
            const lessons = await LessonRepository.findByStudentPhone(student.phone);
            studentDetailsList.push({
                ...student,
                lessons,
            });
        }
        return studentDetailsList;
    }

    static async getUserByPhone(phone: string): Promise<{ student: IUserModel | null; lessons: ILessonModel[] }> {
        const student = await UserRepository.findByPhone(phone);
        if (!student) {
            return { student: null, lessons: [] };
        }
        const lessons = await LessonRepository.findByStudentPhone(phone);
        return { student, lessons };
    }

    static async editUser(phone: string, data: Partial<IUserModel>): Promise<boolean> {
        const user = await UserRepository.findByPhone(phone);
        if (!user) {
            throw new Error(`User with phone number ${phone} not found`);
        }

        if (data.phone && data.phone !== phone) {
            const taken = await UserRepository.findByPhone(data.phone);
            if (taken) {
                throw new Error(`Phone number ${data.phone} is already taken`);
            }
        }

        if (data.email && data.email !== user.email) {
            const taken = await UserRepository.findByEmail(data.email);
            if (taken) {
                throw new Error(`Email ${data.email} is already taken`);
            }
        }

        return await UserRepository.update(phone, data);
    }

    static async deleteUser(phone: string): Promise<boolean> {
        const success = await UserRepository.delete(phone);
        if (success) {
            await LessonRepository.deleteByStudentPhone(phone);
        }
        return success;
    }
}
