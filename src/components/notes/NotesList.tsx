import React, { useState, useEffect } from 'react';
import { NoteCard } from './NoteCard';
import type { Note } from './NoteCard';
import { NotesForm } from './NotesForm';

const API_URL = 'http://localhost:7070/notes';

export const NotesList: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadNotes = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Failed to fetch notes');
            }
            const data = await response.json();
            setNotes(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNotes();
    }, []);

    const addNote = async (content: string) => {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id: 0, content }),
            });
            if (!response.ok) {
                throw new Error('Failed to add note');
            }
            loadNotes();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const deleteNote = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete note');
            }
            loadNotes();
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="notes-list">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2>Notes</h2>
                <button onClick={loadNotes} style={{ cursor: 'pointer', fontSize: '20px' }}>↻</button>
            </div>
            
            <NotesForm onAdd={addNote} />
            
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {notes.map(note => (
                    <NoteCard key={note.id} note={note} onDelete={deleteNote} />
                ))}
            </div>
        </div>
    );
};
