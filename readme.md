```markdown
# Chmurowe REST API - E-Commerce

Projekt zaliczeniowy z przedmiotu Przetwarzanie w chmurze. API służące do zarządzania katalogiem produktów i składania zamówień.

## Zastosowane technologie

* **Platforma:** Node.js + Express.js
* **Trwały zapis:** plik `db.json` (zgodnie z założeniami projektu)
* **Autoryzacja:** tokeny JWT

---

## Dokumentacja Endpointów

### 1. Logowanie

* **Metoda:** `POST` `/login`
* **Opis:** Loguje użytkownika i generuje token dostępu.
* **Body (JSON):**

```json
{
  "username": "admin",
  "password": "admin123"
}
```

* **Odpowiedź:** Zwraca token JWT (HTTP 200).

### 2. Pobieranie produktów (Publiczne)

* **Metoda:** `GET` `/products`
* **Opis:** Zwraca listę wszystkich dostępnych produktów.
* **Odpowiedź:** Tablica obiektów JSON (HTTP 200).

### 3. Dodawanie produktu (Chronione)

* **Metoda:** `POST` `/products`
* **Opis:** Dodaje nowy produkt do bazy. Wymaga autoryzacji.
* **Nagłówek:** `Authorization: Bearer <twój_token>`
* **Body (JSON):**

```json
{
  "name": "Laptop",
  "price": 3000
}
```

* **Odpowiedź:** Komunikat o sukcesie (HTTP 201).

### 4. Składanie zamówienia

* **Metoda:** `POST` `/orders`
* **Opis:** Oblicza całkowitą cenę na podstawie ilości. Zawiera walidację danych.
* **Body (JSON):**

```json
{
  "productId": 1715182000000,
  "quantity": 2
}
```

* **Odpowiedź:** Status oraz obliczona kwota `total` (HTTP 201). Zwraca błąd 422 przy błędnych danych wejściowych.

### 5. Usuwanie produktu (Chronione)

* **Metoda:** `DELETE` `/products/:id`
* **Opis:** Usuwa produkt z bazy danych po ID. Wymaga autoryzacji.
* **Odpowiedź:** Brak zawartości (HTTP 204). Zwraca 404, jeśli nie znaleziono.