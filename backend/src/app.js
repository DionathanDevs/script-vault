import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';

import itemRoutes from './routes/itemRoutes.js';
import errorHandler from './middlewares/errorHandler.js';

const createApp = () => {
    const app = express();

    // Security & performance
    app.use(helmet());
    app.use(
        cors({
            origin: process.env.SCRIPT_CORS_ORIGIN || 'http://localhost:5173',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
        }),
    );
    app.use(compression());

    // Logging & parsing
    app.use(morgan('dev'));
    app.use(express.json({ limit: '1mb' }));
    app.use(express.urlencoded({ extended: true }));

    // Health check
    app.get('/health', (_req, res) => res.json({ status: 'ok' }));

    // Routes
    app.use('/api/items', itemRoutes);

    // 404
    app.use((_req, res) => res.status(404).json({ error: { message: 'Route not found' } }));

    // Centralized error handler
    app.use(errorHandler);

    return app;
};

export default createApp;
