import { DatabaseAdapter } from '../common/infrastructure/database.adapter';
import { COLLECTIONS } from '@config/collections';

export interface ILessonModel {
    id?: string;
    studentPhone: string;
    title: string;
    description: string;
    status: 'assigned' | 'completed';
    createdAt?: Date;
    updatedAt?: Date;
}

export class LessonRepository {
    private static get collection() {
        return DatabaseAdapter.Firestore.collection(COLLECTIONS.LESSONS);
    }

    private static toModel(doc: any): ILessonModel | null {
        if (!doc.exists) return null;
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
            updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
        } as ILessonModel;
    }

    static async findByStudentPhone(studentPhone: string): Promise<ILessonModel[]> {
        const snapshot = await this.collection.where('studentPhone', '==', studentPhone).orderBy('createdAt', 'desc').get();
        return snapshot.docs.map(doc => this.toModel(doc)).filter(Boolean) as ILessonModel[];
    }

    static async create(lesson: Omit<ILessonModel, 'id'>): Promise<ILessonModel> {
        const data = {
            ...lesson,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        const docRef = await this.collection.add(data);
        return { id: docRef.id, ...data };
    }

    static async updateStatus(lessonId: string, status: 'assigned' | 'completed'): Promise<boolean> {
        try {
            const docRef = this.collection.doc(lessonId);
            const doc = await docRef.get();
            if (!doc.exists) return false;
            await docRef.update({
                status,
                updatedAt: new Date(),
            });
            return true;
        } catch {
            return false;
        }
    }

    static async deleteByStudentPhone(studentPhone: string): Promise<void> {
        const snapshot = await this.collection.where('studentPhone', '==', studentPhone).get();
        const batch = DatabaseAdapter.Firestore.batch();
        snapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
        });
        await batch.commit();
    }
}
