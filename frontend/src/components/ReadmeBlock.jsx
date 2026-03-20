import { useState } from 'react';
import './ReadmeBlock.css';

export default function ReadmeBlock({ item, onEdit, onDelete }) {
    const [confirmDelete, setConfirmDelete] = useState(false);

    const tags = item.tags ? item.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

    return (
        <div className="readme-block">
            <div className="readme-header">
                <div className="readme-icon">📄</div>
                <div className="readme-title-area">
                    <span className="readme-title">{item.title}</span>
                    <span className="readme-badge">README</span>
                </div>
                <div className="readme-actions">
                    <button className="btn-icon btn-edit" onClick={() => onEdit(item)} title="Edit">✎</button>
                    {confirmDelete ? (
                        <>
                            <button className="btn-icon btn-confirm-delete" onClick={() => onDelete(item.id)}>✕</button>
                            <button className="btn-icon btn-cancel" onClick={() => setConfirmDelete(false)}>↩</button>
                        </>
                    ) : (
                        <button className="btn-icon btn-delete" onClick={() => setConfirmDelete(true)} title="Delete">🗑</button>
                    )}
                </div>
            </div>

            <div className="readme-body">
                <pre className="readme-content">{item.content}</pre>
            </div>

            <div className="readme-footer">
                <div className="tag-list">
                    {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <span className="readme-date">
                    {new Date(item.updated_at || item.created_at).toLocaleDateString('pt-BR')}
                </span>
            </div>
        </div>
    );
}
