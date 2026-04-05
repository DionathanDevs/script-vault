import ItemRepository from '../repositories/ItemRepository.js';

// Singleton pattern
let instance = null;

class ItemService {
    constructor() {
        if (instance) return instance;
        this.repo = ItemRepository;
        instance = this;
    }

    _validate({ type, title, content }) {
        const errors = [];
        const validTypes = ['script', 'link', 'readme'];

        if (!type || !validTypes.includes(type)) {
            errors.push(`type must be one of: ${validTypes.join(', ')}`);
        }
        if (!title || title.trim().length === 0) {
            errors.push('title is required');
        }
        if (!content || content.trim().length === 0) {
            errors.push('content is required');
        }
        if (type === 'link' && content) {
            try {
                new URL(content);
            } catch {
                errors.push('content must be a valid URL for type=link');
            }
        }

        if (errors.length > 0) {
            const err = new Error(errors.join('; '));
            err.status = 400;
            throw err;
        }
    }

    async getAll(filters) {
        return this.repo.findAll(filters);
    }

    async getById(id) {
        const item = await this.repo.findById(id);
        if (!item) {
            const err = new Error(`Item with id ${id} not found`);
            err.status = 404;
            throw err;
        }
        return item;
    }

    async create(data) {
        this._validate(data);
        return this.repo.create(data);
    }

    async update(id, data) {
        await this.getById(id); // ensures it exists
        return this.repo.update(id, data);
    }

    async delete(id) {
        await this.getById(id);
        return this.repo.delete(id);
    }
}

export default new ItemService();
