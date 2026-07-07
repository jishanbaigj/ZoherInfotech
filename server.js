import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'json');
const dataFile = path.join(dataDir, 'contacts.json');

app.use(cors());
app.use(express.json());

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, '[]', 'utf8');
}

const readContacts = () => JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const writeContacts = (contacts) => fs.writeFileSync(dataFile, JSON.stringify(contacts, null, 2), 'utf8');

app.get('/api/contact-count', (_req, res) => {
  const contacts = readContacts();
  res.json({ count: contacts.length });
});

app.post('/api/contact', (req, res) => {
  const { name, contact, email } = req.body || {};

  if (!name || !contact || !email) {
    return res.status(400).json({ message: 'Please provide your name, contact, and email.' });
  }

  const entry = { name, contact, email, createdAt: new Date().toISOString() };
  const existing = readContacts();
  existing.push(entry);
  writeContacts(existing);

  res.status(201).json({ message: 'Contact saved', entry, count: existing.length });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
