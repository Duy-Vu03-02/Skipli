import { DatabaseAdapter } from '../common/infrastructure/database.adapter';
import { COLLECTIONS } from '@config/collections';
import { Timestamp } from 'firebase-admin/firestore';

export interface IOtpModel {
    id?: string;
    identifier: string;
    code: string;
    type: 'sms' | 'email';
    expiresAt: Date;
    createdAt?: Date;
}

export class OtpRepository {
    private static get collection() {
        return DatabaseAdapter.Firestore.collection(COLLECTIONS.OTPS);
    }

    static async saveOtp(identifier: string, code: string, type: 'sms' | 'email'): Promise<void> {
        try {
            const snapshot = await this.collection
                .where('identifier', '==', identifier.toLowerCase())
                .where('type', '==', type)
                .get();

            if (!snapshot.empty) {
                const batch = DatabaseAdapter.Firestore.batch();
                for (const doc of snapshot.docs) {
                    batch.delete(doc.ref);
                }
                await batch.commit();
            }

            const now = new Date();
            const expiresDate = new Date(now.getTime() + 10 * 60 * 1000);

            const dataToSave = {
                identifier: identifier.toLowerCase(),
                code,
                type,
                expiresAt: Timestamp.fromDate(expiresDate),
                createdAt: Timestamp.fromDate(now),
            };

            await this.collection.add(dataToSave);
        } catch (error: any) {
            throw new Error(`Không thể save OTP vào DB: ${error.message}`);
        }
    }

    static async validateOtp(identifier: string, code: string, type: 'sms' | 'email'): Promise<boolean> {
        try {
            const now = new Date();
            const snapshot = await this.collection
                .where('identifier', '==', identifier.toLowerCase())
                .where('code', '==', code)
                .where('type', '==', type)
                .get();



            if (snapshot.empty) return false;

            const doc = snapshot.docs[0];
            const data = doc.data();

            const expiresAt = data.expiresAt instanceof Timestamp
                ? data.expiresAt.toDate()
                : new Date(data.expiresAt);

            if (expiresAt < now) {
                await doc.ref.delete();
                return false;
            }

            await doc.ref.delete();
            return true;
        } catch (error: any) {
            return false;
        }
    }
}