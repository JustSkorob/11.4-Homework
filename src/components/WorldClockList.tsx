import React, { useState } from 'react';
import { WorldClock } from './WorldClock';
import { WorldClockForm } from './WorldClockForm';

interface ClockData {
    id: string;
    name: string;
    timezone: number;
}

export const WorldClockList: React.FC = () => {
    const [clocks, setClocks] = useState<ClockData[]>([]);

    const addClock = (name: string, timezone: number) => {
        const newClock: ClockData = {
            id: Date.now().toString(),
            name,
            timezone,
        };
        setClocks([...clocks, newClock]);
    };

    const removeClock = (id: string) => {
        setClocks(clocks.filter(clock => clock.id !== id));
    };

    return (
        <div className="world-clock-list">
            <h2>Мировые часы</h2>
            <WorldClockForm onAdd={addClock} />
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {clocks.map(clock => (
                    <WorldClock
                        key={clock.id}
                        id={clock.id}
                        name={clock.name}
                        timezone={clock.timezone}
                        onRemove={removeClock}
                    />
                ))}
            </div>
        </div>
    );
};
