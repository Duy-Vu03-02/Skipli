import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';
import twilio from 'twilio';
import logger from '@common/logger';
import { UserRepository, IUserModel } from '../../repositories/user.repository';
import { OtpRepository } from '../../repositories/otp.repository';
import { IUserRole } from '../user/user.interface';
import {
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER,
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM
} from '@config/environment';

export class AuthService {
    static async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    }

    static async comparePassword(password: string, hash: string): Promise<boolean> {
        return await bcrypt.compare(password, hash);
    }

    private static async sendSMS(phone: string, message: string): Promise<void> {
        if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_PHONE_NUMBER) {
            try {
                const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
                await client.messages.create({
                    body: message,
                    from: TWILIO_PHONE_NUMBER,
                    to: phone,
                });
                logger.info(`SMS sent successfully to ${phone} via Twilio`);
            } catch (error) {
                logger.error(`Failed to send SMS to ${phone} via Twilio:`, error);
                logger.info(`[SMS Fallback] To: ${phone} | Content: ${message}`);
            }
        } else {
            logger.info(`[SMS Fallback (No Credentials)] To: ${phone} | Content: ${message}`);
        }
    }

    static async sendEmail(email: string, subject: string, htmlContent: string): Promise<void> {
        if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
            try {
                const transporter = nodemailer.createTransport({
                    host: SMTP_HOST,
                    port: SMTP_PORT,
                    secure: SMTP_PORT === 465,
                    auth: {
                        user: SMTP_USER,
                        pass: SMTP_PASS,
                    },
                });

                await transporter.sendMail({
                    from: SMTP_FROM,
                    to: email,
                    subject,
                    html: htmlContent,
                });
                logger.info(`Email sent successfully to ${email}`);
            } catch (error) {
                logger.error(`Failed to send email to ${email}:`, error);
                logger.info(`[Email Fallback] To: ${email} | Subject: ${subject} | Content snippet: ${htmlContent.substring(0, 200)}...`);
            }
        } else {
            logger.info(`[Email Fallback (No Credentials)] To: ${email} | Subject: ${subject} | Content: ${htmlContent}`);
        }
    }

    static async createAccessCode(phoneNumber: string): Promise<{ success: boolean }> {
        const accessCode = Math.floor(100000 + Math.random() * 900000).toString();

        await OtpRepository.saveOtp(phoneNumber, accessCode, 'sms');

        await UserRepository.create({
            phone: phoneNumber,
            role: IUserRole.Intructor
        });

        const message = `Your Classroom Management App access code is ${accessCode}. It will expire in 10 minutes.`;
        await this.sendSMS(phoneNumber, message);

        return { success: true };
    }

    static async validateAccessCode(phoneNumber: string, accessCode: string): Promise<{ success: boolean; role?: IUserRole; phone?: string; user?: any }> {
        const isValid = await OtpRepository.validateOtp(phoneNumber, accessCode, 'sms');
        if (!isValid) {
            return { success: false };
        }

        const user = await UserRepository.findByPhone(phoneNumber);
        if (!user) {
            return { success: false };
        }

        return {
            success: true,
            role: user.role,
            phone: user.phone,
            user: {
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        };
    }

    static async loginEmail(email: string): Promise<{ success: boolean; code: string }> {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new Error('Student account not found with this email.');
        }

        const accessCode = Math.floor(100000 + Math.random() * 900000).toString();

        await OtpRepository.saveOtp(email, accessCode, 'email');

        const html = `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                <h2>Classroom Management Access Code</h2>
                <p>Hello ${user.name},</p>
                <p>You requested a login code for your Student Dashboard. Use the 6-digit access code below to verify your login:</p>
                <div style="font-size: 24px; font-weight: bold; background-color: #f0f0f0; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0; letter-spacing: 5px;">
                    ${accessCode}
                </div>
                <p>This code will expire in 10 minutes. If you did not request this, please ignore this email.</p>
            </div>
        `;
        await this.sendEmail(email, 'Your Student Login Access Code', html);

        return { success: true, code: accessCode };
    }

    static async validateEmailAccessCode(email: string, accessCode: string): Promise<{ success: boolean; role?: IUserRole; phone?: string; user?: any }> {
        const isValid = await OtpRepository.validateOtp(email, accessCode, 'email');
        if (!isValid) {
            return { success: false };
        }

        const user = await UserRepository.findByEmail(email);
        if (!user) {
            return { success: false };
        }

        return {
            success: true,
            role: user.role,
            phone: user.phone,
            user: {
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        };
    }

    static async setupStudentAccount(token: string, username: string, password: string): Promise<{ success: boolean; message: string }> {
        const user = await UserRepository.findBySetupToken(token);
        if (!user) {
            throw new Error('Invalid or expired account verification token.');
        }

        const existingUser = await UserRepository.findByUsername(username);
        if (existingUser && existingUser.phone !== user.phone) {
            throw new Error('Username is already taken.');
        }

        const passwordHash = await this.hashPassword(password);

        await UserRepository.update(user.phone, {
            username: username.toLowerCase(),
            passwordHash,
            setupToken: null,
        });

        return { success: true, message: 'Account credentials successfully set up.' };
    }

    static async loginPassword(usernameOrEmail: string, password: string): Promise<{ success: boolean; role?: IUserRole; phone?: string; user?: any }> {
        let user: IUserModel | null = null;
        if (usernameOrEmail.includes('@')) {
            user = await UserRepository.findByEmail(usernameOrEmail);
        } else {
            user = await UserRepository.findByUsername(usernameOrEmail);
        }

        if (!user || !user.passwordHash) {
            throw new Error('Invalid credentials or account not set up yet.');
        }

        const isPasswordValid = await this.comparePassword(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials.');
        }

        return {
            success: true,
            role: user.role,
            phone: user.phone,
            user: {
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        };
    }
}
