import { Request, Response, NextFunction } from 'express';
import { AuthService } from '@common/auth/auth.service';

export class AuthController {
    static async createAccessCode(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone } = req.body;
            const result = await AuthService.createAccessCode(phone);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }

    static async validateAccessCode(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone, accessCode } = req.body;
            const result = await AuthService.validateAccessCode(phone, accessCode);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }

    static async loginEmail(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email } = req.body;
            const result = await AuthService.loginEmail(email);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }

    static async validateEmailAccessCode(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email, accessCode } = req.body;
            const result = await AuthService.validateEmailAccessCode(email, accessCode);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }

    static async setupStudentAccount(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { token, username, password } = req.body;
            const result = await AuthService.setupStudentAccount(token, username, password);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }

    static async loginPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { usernameOrEmail, password } = req.body;
            const result = await AuthService.loginPassword(usernameOrEmail, password);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }
}
