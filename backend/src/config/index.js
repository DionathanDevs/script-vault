import 'dotenv/config';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.SCRIPT_ENV_PORT || process.env.PORT || '3001', 10),
    db: {
        client: 'sqlite3',
        connection: {
            filename: process.env.SCRIPT_DB_PATH || join(__dirname, '../../data/db.sqlite'),
        },
        pool: {
            min: 1,
            max: 5,
            afterCreate(conn, done) {
                conn.run('PRAGMA foreign_keys = ON', done);
            },
        },
        useNullAsDefault: true,
        migrations: {
            directory: join(__dirname, '../db/migrations'),
        },
    },
};

export default config;
