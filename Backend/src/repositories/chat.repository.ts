import { DatabaseAdapter } from '../common/infrastructure/database.adapter';

export interface IChatMessage {
    senderPhone: string;
    senderName: string;
    content: string;
    timestamp: number;
}

export class ChatRepository {
    private static get ref() {
        return DatabaseAdapter.RealtimeDB.ref('chats');
    }

    static async saveMessage(studentPhone: string, message: Omit<IChatMessage, 'timestamp'>): Promise<IChatMessage> {
        const chatRef = this.ref.child(studentPhone);
        const newMessageRef = chatRef.push();

        const data: IChatMessage = {
            ...message,
            timestamp: Date.now(),
        };

        await newMessageRef.set(data);
        return data;
    }

    static async getMessageHistory(studentPhone: string): Promise<IChatMessage[]> {
        const chatRef = this.ref.child(studentPhone);
        const snapshot = await chatRef.once('value');
        const val = snapshot.val();
        if (!val) return [];

        return Object.values(val) as IChatMessage[];
    }
}
