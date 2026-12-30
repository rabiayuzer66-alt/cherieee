const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'cherie.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
app.use(express.json({ limit: '15mb' }));

// Statik CHÉRIE arayüzü
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cheryyeni.html'));
});
app.use(express.static(path.join(__dirname, 'public')));

// CHÉRIE'nin beklediği API uçları
app.get('/api/data', (_req, res) => {
  if (!fs.existsSync(DB_FILE)) {
    return res.json({ empty: true, data: null });
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const data = JSON.parse(raw);
    res.json({ empty: false, data });
  } catch {
    res.status(500).json({ error: 'Veri okunamadı' });
  }
});

app.put('/api/data', (req, res) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(req.body), 'utf8');
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Kaydedilemedi' });
  }
});

app.listen(PORT, () => {
  console.log(`CHÉRIE 7/24 aktif: http://0.0.0.0:${PORT}`);
});