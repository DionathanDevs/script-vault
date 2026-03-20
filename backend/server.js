import 'dotenv/config';
import createApp from './src/app.js';
import { knexInstance } from './src/db/database.js';
import config from './src/config/index.js';

const start = async () => {
    try {
        // Run migrations on startup
        await knexInstance.migrate.latest();
        console.log('[DB] Migrations applied.');

        const app = createApp();

        const server = app.listen(config.port, () => {
            console.log(`[SERVER] Running on http://localhost:${config.port} (${config.env})`);
        });

        // Graceful shutdown
        const shutdown = async (signal) => {
            console.log(`\n[SERVER] ${signal} received. Shutting down gracefully...`);
            server.close(async () => {
                await knexInstance.destroy();
                console.log('[DB] Connection pool closed.');
                process.exit(0);
            });
        };

        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGINT', () => shutdown('SIGINT'));
    } catch (err) {
        console.error('[SERVER] Startup failed:', err);
        process.exit(1);
    }
};

start();
