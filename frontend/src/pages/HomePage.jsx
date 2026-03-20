import { useState } from 'react';
import { useItems } from '../hooks/useItems.js';
import TerminalBlock from '../components/TerminalBlock.jsx';
import LinkBlock from '../components/LinkBlock.jsx';
import ReadmeBlock from '../components/ReadmeBlock.jsx';
import ItemForm from '../components/ItemForm.jsx';
import './HomePage.css';

const TYPE_TABS = [
    { value: 'all', label: 'All', icon: '◈' },
    { value: 'script', label: 'Scripts', icon: '⚡' },
    { value: 'link', label: 'Links', icon: '🔗' },
    { value: 'readme', label: 'READMEs', icon: '📄' },
];

const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'az', label: 'A → Z' },
];

export default function HomePage() {
    const { items, loading, error, filters, updateFilter, createItem, updateItem, deleteItem } = useItems();
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [saving, setSaving] = useState(false);

    const openCreate = () => { setEditingItem(null); setModalOpen(true); };
    const openEdit = (item) => { setEditingItem(item); setModalOpen(true); };
    const closeModal = () => { setModalOpen(false); setEditingItem(null); };

    const handleSave = async (form) => {
        setSaving(true);
        try {
            if (editingItem) {
                await updateItem(editingItem.id, form);
            } else {
                await createItem(form);
            }
        } finally {
            setSaving(false);
        }
    };

    const renderItem = (item) => {
        const props = { key: item.id, item, onEdit: openEdit, onDelete: deleteItem };
        if (item.type === 'script') return <TerminalBlock {...props} />;
        if (item.type === 'link') return <LinkBlock {...props} />;
        return <ReadmeBlock {...props} />;
    };

    return (
        <div className="home">
            {/* Topbar */}
            <header className="topbar">
                <div className="topbar-brand">
                    <span className="brand-icon">⚙</span>
                    <div>
                        <h1 className="brand-name">ScriptVault</h1>
                        <p className="brand-sub">scripts · links · readmes</p>
                    </div>
                </div>
                <button className="btn-new" onClick={openCreate} id="btn-new-item">
                    <span>+</span> New
                </button>
            </header>

            {/* Toolbar */}
            <div className="toolbar">
                <div className="tabs">
                    {TYPE_TABS.map((tab) => (
                        <button
                            key={tab.value}
                            className={`tab ${filters.type === tab.value ? 'tab-active' : ''}`}
                            onClick={() => updateFilter('type', tab.value)}
                        >
                            <span>{tab.icon}</span> {tab.label}
                        </button>
                    ))}
                </div>

                <div className="toolbar-right">
                    <div className="search-wrap">
                        <span className="search-icon">⌕</span>
                        <input
                            id="search-input"
                            className="search-input"
                            type="text"
                            placeholder="Search by title..."
                            value={filters.search}
                            onChange={(e) => updateFilter('search', e.target.value)}
                        />
                        {filters.search && (
                            <button className="search-clear" onClick={() => updateFilter('search', '')}>✕</button>
                        )}
                    </div>

                    <select
                        className="sort-select"
                        value={filters.sort}
                        onChange={(e) => updateFilter('sort', e.target.value)}
                    >
                        {SORT_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Content */}
            <main className="content">
                {loading && (
                    <div className="state-msg">
                        <div className="loader" />
                        <span>Loading...</span>
                    </div>
                )}

                {error && (
                    <div className="state-msg state-error">
                        <span>⚠ {error}</span>
                    </div>
                )}

                {!loading && !error && items.length === 0 && (
                    <div className="state-empty">
                        <div className="empty-icon">⚙</div>
                        <p className="empty-title">Nothing here yet</p>
                        <p className="empty-sub">
                            {filters.search ? `No results for "${filters.search}"` : 'Create your first script, link, or README'}
                        </p>
                        {!filters.search && (
                            <button className="btn-new" onClick={openCreate} style={{ marginTop: 16 }}>
                                + New Item
                            </button>
                        )}
                    </div>
                )}

                {!loading && !error && items.length > 0 && (
                    <>
                        <div className="results-count">
                            {items.length} {items.length === 1 ? 'item' : 'items'}
                            {filters.search && <span> matching "<em>{filters.search}</em>"</span>}
                        </div>
                        <div className="items-grid">
                            {items.map(renderItem)}
                        </div>
                    </>
                )}
            </main>

            {/* Modal */}
            {modalOpen && (
                <ItemForm
                    item={editingItem}
                    onSave={handleSave}
                    onClose={closeModal}
                    loading={saving}
                />
            )}
        </div>
    );
}
