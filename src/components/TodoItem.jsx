import { useState, useRef, useEffect } from 'react';

function TodoItem({ task, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleDoubleClick = () => {
        setIsEditing(true);
        setEditText(task.text);
    };

    const handleSave = () => {
        const trimmed = editText.trim();
        if (trimmed && trimmed !== task.text) {
            onEdit?.(task.id, trimmed);
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
        }
    };

    return (
        <li style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px',
            borderBottom: '1px solid #eee'
        }}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />
            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    style={{
                        flex: 1,
                        padding: '4px',
                        fontSize: 'inherit',
                        borderRadius: '4px',
                        border: '1px solid #ddd',
                        backgroundColor: 'var(--bg-color)',
                        color: 'var(--text-color)'
                    }}
                />
            ) : (
                <span
                    style={{
                        flex: 1,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#999' : '',
                        cursor: 'text'
                    }}
                    onDoubleClick={handleDoubleClick}
                >
                    {task.text}
                </span>
            )}
            <button
                onClick={() => onDelete(task.id)}
                style={{
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer'
                }}
            >
                Удалить
            </button>
        </li>
    );
}

export default TodoItem;