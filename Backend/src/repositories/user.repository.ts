import { DatabaseAdapter } from '../common/infrastructure/database.adapter';
import { COLLECTIONS } from '@config/collections';
import { IUserRole } from '../common/user/user.interface';

export interface IUserModel {
    id?: string;
    name?: string;
    phone: string;
    email?: string;
    role: IUserRole;
    address?: string;
    username?: string;
    passwordHash?: string;
    setupToken?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export class UserRepository {
    private static get collection() {
        return DatabaseAdapter.Firestore.collection(COLLECTIONS.USERS);
    }

    private static toModel(doc: any): IUserModel | null {
        if (!doc.exists) return null;
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
            updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
        } as IUserModel;
    }

    static async findByPhone(phone: string): Promise<IUserModel | null> {
        const snapshot = await this.collection.where('phone', '==', phone).limit(1).get();
        if (snapshot.empty) return null;
        return this.toModel(snapshot.docs[0]);
    }

    static async findByEmail(email: string): Promise<IUserModel | null> {
        const snapshot = await this.collection.where('email', '==', email.toLowerCase()).limit(1).get();
        if (snapshot.empty) return null;
        return this.toModel(snapshot.docs[0]);
    }

    static async findByUsername(username: string): Promise<IUserModel | null> {
        const snapshot = await this.collection.where('username', '==', username.toLowerCase()).limit(1).get();
        if (snapshot.empty) return null;
        return this.toModel(snapshot.docs[0]);
    }

    static async findBySetupToken(token: string): Promise<IUserModel | null> {
        const snapshot = await this.collection.where('setupToken', '==', token).limit(1).get();
        if (snapshot.empty) return null;
        return this.toModel(snapshot.docs[0]);
    }

    static async create(user: Omit<IUserModel, 'id'>): Promise<IUserModel> {
        const data = {
            ...user,
            email: user?.email?.toLowerCase() || null,
            username: user?.username?.toLowerCase() || null,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        const docRef = await this.collection.add(data);
        return { id: docRef.id, ...data };
    }

    static async update(phone: string, data: Partial<IUserModel>): Promise<boolean> {
        const snapshot = await this.collection.where('phone', '==', phone).limit(1).get();
        if (snapshot.empty) return false;

        const updateData: any = {
            ...data,
            updatedAt: new Date(),
        };
        if (data.email) updateData.email = data.email.toLowerCase();
        if (data.username) updateData.username = data.username.toLowerCase();

        await snapshot.docs[0].ref.update(updateData);
        return true;
    }

    static async delete(phone: string): Promise<boolean> {
        const snapshot = await this.collection.where('phone', '==', phone).limit(1).get();
        if (snapshot.empty) return false;
        await snapshot.docs[0].ref.delete();
        return true;
    }

    static async listAll(): Promise<IUserModel[]> {
        const snapshot = await this.collection.orderBy('createdAt', 'desc').get();
        return snapshot.docs.map(doc => this.toModel(doc)).filter(Boolean) as IUserModel[];
    }
}
