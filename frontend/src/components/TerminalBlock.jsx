import { useState } from 'react';
import './TerminalBlock.css';

const LANGUAGE_COLORS = {
    bash: '#50fa7b',
    shell: '#50fa7b',
    sh: '#50fa7b',
    python: '#8be9fd',
    javascript: '#f1fa8c',
    js: '#f1fa8c',
    typescript: '#8be9fd',
    ts: '#8be9fd',
    sql: '#ffb86c',
    yaml: '#ff79c6',
    json: '#ffb86c',
    docker: '#8be9fd',
};

export default function TerminalBlock({ item, onEdit, onDelete }) {
    const [copied, setCopied] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const langColor = LANGUAGE_COLORS[item.language?.toLowerCase()] || '#bd93f9';

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(item.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* fallback */
        }
    };

    const tags = item.tags ? item.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

    return (
        <div className="terminal-block">
            {/* Header bar */}
            <div className="terminal-header">
                <div className="terminal-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                </div>
                <div className="terminal-title-area">
                    <span className="terminal-title">{item.title}</span>
                    {item.language && (
                        <span className="terminal-lang" style={{ color: langColor }}>
                            {item.language}
                        </span>
                    )}
                </div>
                <div className="terminal-actions">
                    <button className="btn-icon btn-copy" onClick={handleCopy} title="Copy">
                        {copied ? '✓' : '⎘'}
                    </button>
                    <button className="btn-icon btn-edit" onClick={() => onEdit(item)} title="Edit">
                        ✎
                    </button>
                    {confirmDelete ? (
                        <>
                            <button className="btn-icon btn-confirm-delete" onClick={() => onDelete(item.id)} title="Confirm delete">✕</button>
                            <button className="btn-icon btn-cancel" onClick={() => setConfirmDelete(false)} title="Cancel">↩</button>
                        </>
                    ) : (
                        <button className="btn-icon btn-delete" onClick={() => setConfirmDelete(true)} title="Delete">🗑</button>
                    )}
                </div>
            </div>

            {/* Code body */}
            <div className="terminal-body">
                <pre className="terminal-code"><code>{item.content}</code></pre>
            </div>

            {/* Footer */}
            <div className="terminal-footer">
                <div className="tag-list">
                    {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <span className="terminal-date">
                    {new Date(item.updated_at || item.created_at).toLocaleDateString('pt-BR')}
                </span>
            </div>
        </div>
    );
}
