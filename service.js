const { readDB, writeDB } = require('./db');

const ProductService = {
  getAll: () => readDB().products,
  
  create: (name, price) => {
    if (!name || price <= 0) throw new Error('VALIDATION_ERROR');
    const db = readDB();
    const newProduct = { id: Date.now(), name, price };
    
    db.products.push(newProduct);
    writeDB(db);
    return newProduct;
  },
  deleteProduct: (id) => {
    const db = readDB();
    const productIndex = db.products.findIndex(p => p.id === Number(id));
    if (productIndex === -1) throw new Error('NOT_FOUND');
    
    db.products.splice(productIndex, 1);
    writeDB(db);
  },

  createOrder: (productId, quantity) => {
    if (quantity <= 0) throw new Error('VALIDATION_ERROR');
    
    const db = readDB();
    const product = db.products.find(p => p.id === productId);
    if (!product) throw new Error('NOT_FOUND');

    const totalPrice = product.price * quantity; 
    
    const newOrder = { 
        id: Date.now(), 
        product_id: productId, 
        quantity, 
        total_price: totalPrice 
    };
    db.orders.push(newOrder);
    writeDB(db);
    
    return { status: 'Złożono zamówienie', total: totalPrice };
  }
};

module.exports = ProductService;