import { useState } from 'react';
import './LinkBlock.css';

export default function LinkBlock({ item, onEdit, onDelete }) {
    const [copied, setCopied] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(item.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {/* */ }
    };

    const tags = item.tags ? item.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

    let hostname = '';
    try { hostname = new URL(item.content).hostname; } catch {/* */ }

    return (
        <div className="link-block">
            <div className="link-header">
                <div className="link-icon">🔗</div>
                <div className="link-title-area">
                    <span className="link-title">{item.title}</span>
                    {hostname && <span className="link-hostname">{hostname}</span>}
                </div>
                <div className="link-actions">
                    <button className="btn-icon btn-copy" onClick={handleCopy} title="Copy URL">
                        {copied ? '✓' : '⎘'}
                    </button>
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

            <div className="link-body">
                <a href={item.content} target="_blank" rel="noopener noreferrer" className="link-url">
                    <span className="link-prompt">$</span> open <em>{item.content}</em>
                </a>
            </div>

            <div className="link-footer">
                <div className="tag-list">
                    {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <span className="link-date">
                    {new Date(item.updated_at || item.created_at).toLocaleDateString('pt-BR')}
                </span>
            </div>
        </div>
    );
}
