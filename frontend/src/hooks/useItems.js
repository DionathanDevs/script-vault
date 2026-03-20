import { useState, useEffect, useCallback, useRef } from 'react';
import { itemsApi } from '../api/items.js';

export function useItems() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({ type: 'all', search: '', sort: 'newest' });

    const debounceTimer = useRef(null);

    const fetchItems = useCallback(async (f = filters) => {
        setLoading(true);
        setError(null);
        try {
            const res = await itemsApi.getAll(f);
            setItems(res.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    // Debounced re-fetch when filters change
    useEffect(() => {
        clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => fetchItems(filters), 300);
        return () => clearTimeout(debounceTimer.current);
    }, [filters, fetchItems]);

    const createItem = async (data) => {
        const res = await itemsApi.create(data);
        await fetchItems(filters);
        return res.data;
    };

    const updateItem = async (id, data) => {
        const res = await itemsApi.update(id, data);
        setItems((prev) => prev.map((i) => (i.id === id ? res.data : i)));
        return res.data;
    };

    const deleteItem = async (id) => {
        await itemsApi.delete(id);
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    return { items, loading, error, filters, updateFilter, createItem, updateItem, deleteItem };
}
