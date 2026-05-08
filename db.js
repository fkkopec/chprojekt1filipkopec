const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, 'db.json');

// Inicjalizacja pliku z domyślnymi danymi, jeśli nie istnieje
if (!fs.existsSync(dbPath)) {
  const initialData = {
    users: [{ id: 1, username: 'admin', password: 'admin123' }],
    products: [],
    orders: []
  };
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
}

const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

module.exports = { readDB, writeDB };