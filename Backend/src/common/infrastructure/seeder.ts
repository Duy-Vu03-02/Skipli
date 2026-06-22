import crypto from 'crypto';
import { UserRepository } from '../../repositories/user.repository';
import { IUserRole } from '../user/user.interface';
import logger from '@common/logger';

export class Seeder {
    static async seed(): Promise<void> {
        try {
            const defaultPhone = '+1234567890';
            const instructor = await UserRepository.findByPhone(defaultPhone);
            if (!instructor) {
                logger.info('No default instructor found. Seeding default instructor...');

                const passwordHash = crypto.createHash('sha256').update('password123').digest('hex');

                await UserRepository.create({
                    name: 'Default Instructor',
                    phone: defaultPhone,
                    email: 'instructor@example.com',
                    role: IUserRole.Intructor,
                    username: 'instructor',
                    passwordHash,
                });
                logger.info(`Default instructor seeded successfully! Phone: ${defaultPhone}, Password: password123`);
            } else {
                logger.info(`Default instructor already exists: ${defaultPhone}`);
            }
        } catch (error) {
            logger.error('Failed to seed default instructor:', error);
        }
    }
}
