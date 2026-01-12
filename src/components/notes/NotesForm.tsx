import React, { useState } from 'react';

interface NotesFormProps {
    onAdd: (content: string) => void;
}

export const NotesForm: React.FC<NotesFormProps> = ({ onAdd }) => {
    const [content, setContent] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;
        onAdd(content);
        setContent('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>New Note</label>
                <textarea 
                    value={content} 
                    onChange={(e) => setContent(e.target.value)} 
                    required 
                    style={{ width: '100%', height: '60px' }}
                />
            </div>
            <button type="button" onClick={handleSubmit} style={{ cursor: 'pointer' }}>Добавить</button>
        </form>
    );
};
