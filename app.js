require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const ProductService = require('./service');
const { readDB } = require('./db');

const app = express();
app.use(express.json());

//AUTORYZACJA(na 4)
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const dbData = readDB();
  const user = dbData.users.find(u => u.username === username && u.password === password);
  
  if (!user) return res.status(400).json({ error: 'Błędny login lub hasło' });
  
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

//Middleware chroniący dostęp
const authenticate = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'Brak dostępu - wymagany token' });
  
  jwt.verify(token.split(' ')[1], process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Nieprawidłowy token' });
    req.user = user;
    next();
  });
};

// --- ENDPOINTY ---

// Pobieranie wszystkich produktów (Publiczne)
app.get('/products', (req, res) => {
  res.json(ProductService.getAll());
});

// Dodawanie nowego produktu (Chronione)
app.post('/products', authenticate, (req, res) => {
  const { name, price } = req.body;
  ProductService.create(name, price);
  res.status(201).json({ message: 'Produkt utworzony' });
});

// Usuwanie produktu (Chronione)
app.delete('/products/:id', authenticate, (req, res) => {
  ProductService.deleteProduct(req.params.id);
  res.status(204).send();
});

// Składanie zamówienia (Publiczne, z walidacją)
app.post('/orders', (req, res) => {
  const { productId, quantity } = req.body;
  const result = ProductService.createOrder(productId, quantity);
  res.status(201).json(result);
});

//GLOBALNA OBSŁUGA BŁĘDÓW(na 5)
app.use((err, req, res, next) => {
  if (err.message === 'VALIDATION_ERROR') {
    return res.status(422).json({ error: 'Błędne dane wejściowe. Cena/ilość musi być > 0' });
  }
  if (err.message === 'NOT_FOUND') {
    return res.status(404).json({ error: 'Nie znaleziono zasobu' });
  }
  console.error(err);
  res.status(500).json({ error: 'Wewnętrzny błąd serwera' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serwer działa na porcie ${PORT}`));