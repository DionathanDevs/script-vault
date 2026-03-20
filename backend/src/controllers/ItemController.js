import ItemService from '../services/ItemService.js';

const getAll = async (req, res, next) => {
    try {
        const { type, search, sort } = req.query;
        const items = await ItemService.getAll({ type, search, sort });
        res.json({ data: items, total: items.length });
    } catch (err) {
        next(err);
    }
};

const getById = async (req, res, next) => {
    try {
        const item = await ItemService.getById(Number(req.params.id));
        res.json({ data: item });
    } catch (err) {
        next(err);
    }
};

const create = async (req, res, next) => {
    try {
        const item = await ItemService.create(req.body);
        res.status(201).json({ data: item });
    } catch (err) {
        next(err);
    }
};

const update = async (req, res, next) => {
    try {
        const item = await ItemService.update(Number(req.params.id), req.body);
        res.json({ data: item });
    } catch (err) {
        next(err);
    }
};

const remove = async (req, res, next) => {
    try {
        await ItemService.delete(Number(req.params.id));
        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

export default { getAll, getById, create, update, remove };
