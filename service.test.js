const ProductService = require('./service');
const { writeDB } = require('./db');

// Resetowanie bazy przed testami
beforeAll(() => {
  writeDB({
    users: [{ id: 1, username: 'admin', password: 'admin123' }],
    products: [],
    orders: []
  });
});

test('Poprawnie oblicza cenę zamówienia i dodaje je', () => {
  const newProduct = ProductService.create('Laptop', 3000);
  const result = ProductService.createOrder(newProduct.id, 2);
  
  expect(result.total).toBe(6000);
  expect(result.status).toBe('Złożono zamówienie');
});

test('Rzuca błąd przy złych danych walidacji (ilość 0)', () => {
  expect(() => {
    // 999-(fałszywe ID produktu) test wypluje blad ilosci zanim sprawdzi istnienie
    ProductService.createOrder(999, 0);
  }).toThrow('VALIDATION_ERROR');
});