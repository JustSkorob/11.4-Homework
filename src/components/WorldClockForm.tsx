import React, { useState } from 'react';

interface WorldClockFormProps {
    onAdd: (name: string, timezone: number) => void;
}

export const WorldClockForm: React.FC<WorldClockFormProps> = ({ onAdd }) => {
    const [name, setName] = useState('');
    const [timezone, setTimezone] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || timezone === '') return;

        const tz = parseFloat(timezone);
        if (isNaN(tz)) return;

        onAdd(name, tz);
        setName('');
        setTimezone('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <div style={{ marginBottom: '10px' }}>
                <label style={{ marginRight: '10px' }}>Название</label>
                <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label style={{ marginRight: '10px' }}>Временная зона</label>
                <input 
                    type="number" 
                    step="0.1"
                    value={timezone} 
                    onChange={(e) => setTimezone(e.target.value)} 
                    required 
                />
            </div>
            <button type="button" onClick={handleSubmit}>Добавить</button>
        </form>
    );
};
