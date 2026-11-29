require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

const Note = mongoose.model('Note', new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  content: { type: String, required: true, trim: true, maxlength: 2000 },
}, { timestamps: true }));

app.get('/', (req, res) => res.json({ status: 'NoteNest API running' }));

app.get('/api/notes', async (req, res) => {
  try { res.json(await Note.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: 'Could not load notes' }); }
});

app.post('/api/notes', async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'Title and content are required' });
    res.status(201).json(await Note.create({ title, content }));
  } catch (e) { res.status(500).json({ error: 'Could not save note' }); }
});

app.delete('/api/notes/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (e) { res.status(400).json({ error: 'Invalid note id' }); }
});

const PORT = process.env.PORT || 5000;
if (!process.env.MONGODB_URI) { console.error('MONGODB_URI is missing in .env'); process.exit(1); }
mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('MongoDB connected'); app.listen(PORT, () => console.log('Server on port ' + PORT)); })
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
