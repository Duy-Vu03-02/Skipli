import { initializeApp, getApps, deleteApp, App } from 'firebase-admin/app';
import { cert } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getDatabase, Database } from 'firebase-admin/database';
import logger from '@common/logger';
import { LOG_LEVEL, LOG_OUTPUT_JSON } from '@config/environment';
import {
    FIREBASE_PROJECT_ID,
    FIREBASE_CLIENT_EMAIL,
    FIREBASE_PRIVATE_KEY,
    FIREBASE_DATABASE_URL
} from '@config/environment';

export class DatabaseAdapter {
    private static firestoreInstance: Firestore | null = null;
    private static realtimeInstance: Database | null = null;
    private static initializedApps: App[] = [];

    static async connect(): Promise<void> {
        try {
            this.initializedApps = getApps();

            if (this.initializedApps.length === 0) {
                const privateKey = FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

                initializeApp({
                    credential: cert({
                        projectId: FIREBASE_PROJECT_ID,
                        clientEmail: FIREBASE_CLIENT_EMAIL,
                        privateKey: privateKey,
                    }),
                    databaseURL: FIREBASE_DATABASE_URL
                });

                if (LOG_LEVEL === 'debug') {
                    logger.debug('Firebase SDK initialized in debug mode');
                }

                logger.info('Connect to Firebase successfully!');
            }

            this.firestoreInstance = getFirestore();
            this.realtimeInstance = getDatabase();

        } catch (error) {
            logger.error('Connect to Firebase failed!', error);
            process.exit(1);
        }
    }

    static get Firestore(): Firestore {
        if (!this.firestoreInstance) {
            throw new Error('DatabaseAdapter chưa kết nối');
        }
        return this.firestoreInstance;
    }

    static get RealtimeDB(): Database {
        if (!this.realtimeInstance) {
            throw new Error('DatabaseAdapter chưa kết nối');
        }
        return this.realtimeInstance;
    }

    static async disconnect(): Promise<void> {
        try {
            this.initializedApps = getApps();
            if (this.initializedApps.length > 0) {
                await Promise.all(this.initializedApps.map(app => deleteApp(app)));
                this.firestoreInstance = null;
                this.realtimeInstance = null;
                logger.info('Disconnect from Firebase successfully!');
            }
        } catch (error) {
            logger.error('Disconnect from Firebase failed!', error);
        }
    }
}