import { knexInstance } from './database.js';

async function migrate() {
    try {
        await knexInstance.migrate.latest();
        console.log('[DB] Migrations complete.');
    } catch (err) {
        console.error('[DB] Migration failed:', err);
        process.exit(1);
    } finally {
        await knexInstance.destroy();
    }
}

migrate();
