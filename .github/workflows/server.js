const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// SD картасындағы фильмдер папкасы
const filmsDir = '/storage/XXXX-XXXX/films'; // SD карта ID жазыңыз

app.use(express.static(path.join(__dirname, 'public')));

app.get('/films.json', (req, res) => {
  fs.readdir(filmsDir, (err, files) => {
    if (err) return res.status(500).send(err);
    const movies = files.filter(f => f.endsWith('.mp4'));
    res.json(movies);
  });
});

app.get('/films/:name', (req, res) => {
  const filePath = path.join(filmsDir, req.params.name);
  res.sendFile(filePath);
});

app.listen(PORT, () => console.log(`Сервер іске қосылды: http://localhost:${PORT}`));