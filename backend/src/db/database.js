import knex from 'knex';
import config from '../config/index.js';

// Singleton: one Knex instance (connection pool) shared across the app
let instance = null;

class Database {
    constructor() {
        if (instance) return instance;
        this._knex = knex(config.db);
        instance = this;
    }

    get knex() {
        return this._knex;
    }

    async destroy() {
        await this._knex.destroy();
        instance = null;
    }
}

// Export the singleton knex instance directly for convenience
const db = new Database();
export const knexInstance = db.knex;
export default db;
