const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

let notes = [
    {
        id: 0,
        content: 'Initial note'
    }
];
let nextId = 1;

app.get('/notes', (req, res) => {
    res.send(notes);
});

app.post('/notes', (req, res) => {
    const { content } = req.body;
    const newNote = {
        id: nextId++,
        content
    };
    notes.push(newNote);
    res.status(204).send();
});

app.delete('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    notes = notes.filter(note => note.id !== id);
    res.status(204).send();
});

const port = 7070;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
