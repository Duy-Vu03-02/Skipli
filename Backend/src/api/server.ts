import express, { Express } from 'express';
import { Server } from 'http';
import helmet from 'helmet';
import cors from 'cors';
import { Server as SocketIOServer } from 'socket.io';
import routes from '@api/router';
import logger from '@common/logger';
import { NODE_ENV } from '@config/environment';
import { ResponseMiddleware } from '@api/response.middleware';
import { ChatRepository } from '@repositories/chat.repository';


express.response.sendJson = function (data: object) {
    return this.json({ error_code: 0, message: 'OK', ...data });
};

export class ExpressServer {
    private server?: Express;
    private httpServer?: Server;
    private io?: SocketIOServer;

    public async setup(port: number): Promise<Express> {
        const server = express();
        this.setupStandardMiddlewares(server);
        this.setupSecurityMiddlewares(server);
        this.configureRoutes(server);
        this.setupErrorHandlers(server);

        this.httpServer = this.listen(server, port);

        
        this.io = new SocketIOServer(this.httpServer, {
            cors: {
                origin: '*',
                methods: ['GET', 'POST', 'PUT', 'DELETE'],
            }
        });
        this.setupSocketHandlers();

        this.server = server;
        return this.server;
    }

    public listen(server: Express, port: number): Server {
        logger.info(`Starting server on port ${port} (${NODE_ENV})`);
        return server.listen(port);
    }

    public async kill(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.httpServer) {
                this.httpServer.close((err) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    }

    private setupSecurityMiddlewares(server: Express) {
        server.use(helmet());
        server.use(helmet.referrerPolicy({ policy: 'same-origin' }));
        server.use(
            helmet.contentSecurityPolicy({
                directives: {
                    defaultSrc: ["'self'"],
                    styleSrc: ["'unsafe-inline'"],
                    scriptSrc: ["'unsafe-inline'", "'self'"],
                },
            }),
        );
    }

    private setupStandardMiddlewares(server: Express) {
        server.use(cors());
        server.use(express.json());
        server.use(express.urlencoded({ extended: true }));
    }

    private configureRoutes(server: Express) {
        server.use(routes);
    }

    private setupErrorHandlers(server: Express) {
        server.use(ResponseMiddleware.converter);

        server.use(ResponseMiddleware.notFound);

        server.use(ResponseMiddleware.handler);
    }

    private setupSocketHandlers() {
        if (!this.io) return;

        this.io.on('connection', (socket) => {
            const phone = socket.handshake.query.phone as string;
            const role = socket.handshake.query.role as string;
            const name = socket.handshake.query.name as string;

            if (!phone) {
                logger.warn('Socket connected without phone query parameter');
                socket.disconnect();
                return;
            }

            logger.info(`Socket connected: ${name} (${role}) - Phone: ${phone}`);

            socket.on('join_room', (roomName: string) => {
                socket.join(roomName);
                logger.info(`Socket ${phone} joined room ${roomName}`);
            });

            socket.on('leave_room', (roomName: string) => {
                socket.leave(roomName);
                logger.info(`Socket ${phone} left room ${roomName}`);
            });

            socket.on('send_message', async (data: { studentPhone: string; content: string }) => {
                try {
                    const { studentPhone, content } = data;
                    if (!studentPhone || !content) return;

                    const savedMsg = await ChatRepository.saveMessage(studentPhone, {
                        senderPhone: phone,
                        senderName: name || 'Anonymous',
                        content,
                    });

                    this.io.to(studentPhone).emit('receive_message', savedMsg);
                    logger.debug(`Broadcasted message in room ${studentPhone}`);
                } catch (error) {
                    logger.error('Failed to process socket message:', error);
                }
            });

            socket.on('get_history', async (data: { studentPhone: string }) => {
                try {
                    const { studentPhone } = data;
                    if (!studentPhone) return;

                    const history = await ChatRepository.getMessageHistory(studentPhone);
                    socket.emit('message_history', history);
                } catch (error) {
                    logger.error('Failed to get chat history:', error);
                }
            });

            socket.on('disconnect', () => {
                logger.info(`Socket disconnected: ${phone}`);
            });
        });
    }
}

