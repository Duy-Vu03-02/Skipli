import { IAddUser } from '@common/user/user.interface';
import { UserService } from '@common/user/user.service';
import { Request, Response, NextFunction } from 'express';

export class UserController {
    static async addUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const payload = req.body as IAddUser
            const student = await UserService.addUser(payload);
            res.sendJson({ student });
        } catch (error) {
            next(error);
        }
    }


    static async getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const users = await UserService.listUsers();
            res.sendJson({ users });
        } catch (error) {
            next(error);
        }
    }

    static async getUserByPhone(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone } = req.params;
            const result = await UserService.getUserByPhone(phone);
            res.sendJson(result);
        } catch (error) {
            next(error);
        }
    }


    static async editProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone, name, email } = req.body;
            if (!phone) {
                res.status(400).json({ error_code: 1, message: 'Phone number is required' });
                return;
            }
            const success = await UserService.editUser(phone, { name, email });
            res.sendJson({ success });
        } catch (error) {
            next(error);
        }
    }

    static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { phone } = req.params;
            const success = await UserService.deleteUser(phone);
            res.sendJson({ success });
        } catch (error) {
            next(error);
        }
    }
}
