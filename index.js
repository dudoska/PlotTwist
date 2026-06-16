import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const dbScenarios = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', 'twists', 'scenarios.json'), 'utf-8'));
const dbLiveEvents = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', 'twists', 'liveEvents.json'), 'utf-8'));

app.use(express.static(path.join(__dirname, 'src')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'index.html'));
});

app.get('/cliff', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'cliff.html'));
});

app.get('/archive', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'archive.html'));
});

app.get('/props', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'props.html'));
});

app.get('/api/scenarios', (req, res) => {
    res.json(dbScenarios);
});

app.get('/api/scenarios/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * dbScenarios.length);
    res.json({ scenario: dbScenarios[randomIndex] });
});

app.get('/api/events', (req, res) => {
    res.json(dbLiveEvents);
});

app.get('/api/events/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * dbLiveEvents.length);
    res.json({ event: dbLiveEvents[randomIndex] });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});