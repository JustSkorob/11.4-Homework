import React, { useState, useEffect } from 'react';

interface WorldClockProps {
    id: string;
    name: string;
    timezone: number;
    onRemove: (id: string) => void;
}

export const WorldClock: React.FC<WorldClockProps> = ({ id, name, timezone, onRemove }) => {
    const [time, setTime] = useState<Date>(new Date());

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const utc = now.getTime() + now.getTimezoneOffset() * 60000;
            const cityTime = new Date(utc + timezone * 3600000);
            setTime(cityTime);
        };

        updateTime(); // Initial call
        const intervalId = setInterval(updateTime, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, [timezone]);

    return (
        <div className="world-clock" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', display: 'inline-block', position: 'relative' }}>
            <h3>{name}</h3>
            <div className="time">
                {time.toLocaleTimeString([], { hour12: false })}
            </div>
            <button 
                onClick={() => onRemove(id)} 
                style={{ position: 'absolute', top: '5px', right: '5px', background: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer' }}
            >
                x
            </button>
        </div>
    );
};
