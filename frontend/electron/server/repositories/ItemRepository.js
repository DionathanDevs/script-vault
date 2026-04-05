import { knexInstance } from '../db/database.js';

// Singleton pattern
let instance = null;

class ItemRepository {
    constructor() {
        if (instance) return instance;
        this.db = knexInstance;
        instance = this;
    }

    async findAll({ type, search, sort } = {}) {
        let query = this.db('items');

        if (type && type !== 'all') {
            query = query.where('type', type);
        }

        if (search) {
            query = query.whereILike('title', `%${search}%`);
        }

        switch (sort) {
            case 'oldest':
                query = query.orderBy('created_at', 'asc');
                break;
            case 'az':
                query = query.orderBy('title', 'asc');
                break;
            default:
                query = query.orderBy('created_at', 'desc');
        }

        return query.select('*');
    }

    async findById(id) {
        return this.db('items').where({ id }).first();
    }

    async create({ type, title, content, language = null, tags = null }) {
        const [id] = await this.db('items').insert({
            type,
            title,
            content,
            language,
            tags,
        });
        return this.findById(id);
    }

    async update(id, fields) {
        const allowed = ['title', 'content', 'language', 'tags', 'type'];
        const updates = {};
        for (const key of allowed) {
            if (fields[key] !== undefined) updates[key] = fields[key];
        }
        updates.updated_at = new Date().toISOString();

        await this.db('items').where({ id }).update(updates);
        return this.findById(id);
    }

    async delete(id) {
        return this.db('items').where({ id }).delete();
    }
}

export default new ItemRepository();
