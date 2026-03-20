import { useState, useEffect } from 'react';
import './ItemForm.css';

const DEFAULT_FORM = { type: 'script', title: '', content: '', language: 'bash', tags: '' };

export default function ItemForm({ item, onSave, onClose, loading }) {
    const [form, setForm] = useState(DEFAULT_FORM);
    const [error, setError] = useState('');

    useEffect(() => {
        if (item) {
            setForm({
                type: item.type || 'script',
                title: item.title || '',
                content: item.content || '',
                language: item.language || (item.type === 'script' ? 'bash' : ''),
                tags: item.tags || '',
            });
        } else {
            setForm(DEFAULT_FORM);
        }
    }, [item]);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleTypeChange = (e) => {
        const type = e.target.value;
        setForm((f) => ({ ...f, type, language: type === 'script' ? (f.language || 'bash') : '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await onSave(form);
            onClose();
        } catch (err) {
            setError(err.message);
        }
    };

    const isEdit = !!item;

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <div className="modal-dots">
                        <span className="dot dot-red" />
                        <span className="dot dot-yellow" />
                        <span className="dot dot-green" />
                    </div>
                    <span className="modal-title">
                        {isEdit ? '~ edit item' : '~ new item'}
                    </span>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>

                <form className="modal-body" onSubmit={handleSubmit}>
                    {error && <div className="form-error">{error}</div>}

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="type">Type</label>
                            <select id="type" value={form.type} onChange={handleTypeChange}>
                                <option value="script">⚡ Script</option>
                                <option value="link">🔗 Link</option>
                                <option value="readme">📄 README</option>
                            </select>
                        </div>

                        {form.type === 'script' && (
                            <div className="form-group">
                                <label htmlFor="language">Language</label>
                                <select id="language" value={form.language} onChange={set('language')}>
                                    {['bash', 'sh', 'python', 'javascript', 'typescript', 'sql', 'yaml', 'json', 'docker', 'ruby', 'go', 'rust', 'php'].map((l) => (
                                        <option key={l} value={l}>{l}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="e.g. Deploy com Docker"
                            value={form.title}
                            onChange={set('title')}
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">
                            {form.type === 'script' ? 'Script' : form.type === 'link' ? 'URL' : 'Content'}
                        </label>
                        {form.type === 'link' ? (
                            <input
                                id="content"
                                type="url"
                                placeholder="https://..."
                                value={form.content}
                                onChange={set('content')}
                                required
                            />
                        ) : (
                            <textarea
                                id="content"
                                rows={form.type === 'readme' ? 10 : 8}
                                placeholder={form.type === 'script' ? '#!/bin/bash\necho "Hello World"' : 'Escreva sua nota aqui...'}
                                value={form.content}
                                onChange={set('content')}
                                required
                                className="monospace"
                                spellCheck={form.type === 'readme'}
                            />
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="tags">Tags <span className="label-hint">(comma separated)</span></label>
                        <input
                            id="tags"
                            type="text"
                            placeholder="docker, deploy, production"
                            value={form.tags}
                            onChange={set('tags')}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Saving...' : isEdit ? 'Update' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
