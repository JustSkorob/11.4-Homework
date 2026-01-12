import React from 'react';

export interface Note {
    id: number;
    content: string;
}

interface NoteCardProps {
    note: Note;
    onDelete: (id: number) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
    return (
        <div className="note-card" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', position: 'relative', width: '200px', minHeight: '100px' }}>
            <p>{note.content}</p>
            <button 
                onClick={() => onDelete(note.id)} 
                style={{ position: 'absolute', top: '5px', right: '5px', background: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer' }}
            >
                x
            </button>
        </div>
    );
};
